import * as THREE from 'three';

interface FishData {
  basePos: THREE.Vector3;
  speed: number;
  orbitRadius: number;
  phase: number;
  scale: number;
  dir: number;
}

interface MantaData {
  mesh: THREE.Mesh;
  basePos: THREE.Vector3;
  phase: number;
  radius: number;
  speed: number;
}

export class OceanScene {
  private canvas: HTMLCanvasElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private clock = new THREE.Clock();

  private spline: THREE.CatmullRomCurve3;
  private currentProgress = 0;
  private targetProgress = 0;

  private mouseX = 0;
  private mouseY = 0;
  private smoothMouseX = 0;
  private smoothMouseY = 0;

  private threatLevel = 0;
  private targetThreatLevel = 0;

  private waterUniforms: Record<string, THREE.IUniform>;
  private rayUniforms: Record<string, THREE.IUniform>;
  private particleUniforms: Record<string, THREE.IUniform>;
  private reefUniforms: Record<string, THREE.IUniform>;

  private fishMesh!: THREE.InstancedMesh;
  private fishList: FishData[] = [];
  private mantaList: MantaData[] = [];
  private dummy = new THREE.Object3D();

  private ambientLight!: THREE.HemisphereLight;
  private sunLight!: THREE.DirectionalLight;
  private fog!: THREE.FogExp2;

  private rafId = 0;
  private disposed = false;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x073b63);
    this.fog = new THREE.FogExp2(0x08406a, 0.0175);
    this.scene.fog = this.fog;

    this.camera = new THREE.PerspectiveCamera(
      54,
      window.innerWidth / window.innerHeight,
      0.1,
      260
    );

    // Build winding 3D underwater canyon camera path (z = 10 -> z = -220)
    const points: THREE.Vector3[] = [];
    const totalStops = 16;
    for (let i = 0; i < totalStops; i++) {
      const t = i / (totalStops - 1);
      const x = Math.sin(t * Math.PI * 3.1) * 5.2;
      const y = 4.2 - t * 13.5 + Math.cos(t * Math.PI * 4) * 0.9;
      const z = 8 - t * 215;
      points.push(new THREE.Vector3(x, y, z));
    }
    this.spline = new THREE.CatmullRomCurve3(points);

    // Initialize shared shader uniforms
    this.waterUniforms = {
      uTime: { value: 0 },
      uThreat: { value: 0 },
    };
    this.rayUniforms = {
      uTime: { value: 0 },
      uThreat: { value: 0 },
    };
    this.particleUniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
      uThreat: { value: 0 },
    };
    this.reefUniforms = {
      uTime: { value: 0 },
      uThreat: { value: 0 },
    };

    this.setupLighting();
    this.buildWaterSurface();
    this.buildGodRays();
    this.buildReefCanyon();
    this.buildFishSchools();
    this.buildMantaRays();
    this.buildMarineSnow();

    this.bindEvents();
    this.animate();
  }

  public setProgress(progress: number): void {
    this.targetProgress = THREE.MathUtils.clamp(progress, 0, 1);
  }

  public jumpToProgress(progress: number): void {
    const clamped = THREE.MathUtils.clamp(progress, 0, 1);
    this.targetProgress = clamped;
    this.currentProgress = clamped;
  }

  public setThreat(isThreat: boolean): void {
    this.targetThreatLevel = isThreat ? 1 : 0;
  }

  public dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('mousemove', this.onMouseMove);
    this.renderer.dispose();
  }

  private setupLighting(): void {
    this.ambientLight = new THREE.HemisphereLight(0x56d8ff, 0x031a30, 1.35);
    this.scene.add(this.ambientLight);

    this.sunLight = new THREE.DirectionalLight(0x9beeff, 2.2);
    this.sunLight.position.set(18, 42, 24);
    this.scene.add(this.sunLight);

    const rimLight = new THREE.DirectionalLight(0x1b7eb8, 0.9);
    rimLight.position.set(-20, -10, -40);
    this.scene.add(rimLight);
  }

  private buildWaterSurface(): void {
    const geom = new THREE.PlaneGeometry(240, 320, 64, 64);
    geom.rotateX(Math.PI / 2);

    const mat = new THREE.ShaderMaterial({
      uniforms: this.waterUniforms,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
      vertexShader: /* glsl */ `
        uniform float uTime;
        varying vec2 vUv;
        varying float vWave;
        void main() {
          vUv = uv;
          vec3 pos = position;
          float w1 = sin(pos.x * 0.14 + uTime * 0.85) * 0.55;
          float w2 = cos(pos.z * 0.11 + uTime * 0.65) * 0.55;
          float w3 = sin((pos.x + pos.z) * 0.08 - uTime * 0.5) * 0.35;
          pos.y += w1 + w2 + w3;
          vWave = (w1 + w2 + w3) * 0.5 + 0.5;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform float uThreat;
        varying vec2 vUv;
        varying float vWave;

        float causticPattern(vec2 p, float t) {
          vec2 i = p;
          float c = 0.0;
          for (int n = 0; n < 3; n++) {
            float fn = float(n) + 1.0;
            i = p + vec2(
              cos(t * 0.45 * fn - i.x) + sin(t * 0.35 + i.y),
              sin(t * 0.4 * fn - i.y) + cos(t * 0.3 + i.x)
            );
            c += 1.0 / max(length(vec2(p.x / (sin(i.x + t) * 1.4), p.y / (cos(i.y + t) * 1.4))), 0.12);
          }
          return clamp(c * 0.045, 0.0, 1.0);
        }

        void main() {
          float c = causticPattern(vUv * 10.0, uTime * 0.6);
          vec3 baseCol = mix(vec3(0.05, 0.34, 0.56), vec3(0.18, 0.78, 0.98), vWave * 0.65 + c * 0.55);
          vec3 threatCol = mix(vec3(0.28, 0.04, 0.08), vec3(0.75, 0.18, 0.2), vWave * 0.5 + c * 0.3);
          vec3 col = mix(baseCol, threatCol, uThreat * 0.6);
          float edgeFade = smoothstep(0.0, 0.22, vUv.x) * smoothstep(1.0, 0.78, vUv.x);
          gl_FragColor = vec4(col, (0.34 + c * 0.35) * edgeFade);
        }
      `,
    });

    const mesh = new THREE.Mesh(geom, mat);
    mesh.position.set(0, 16.5, -105);
    this.scene.add(mesh);
  }

  private buildGodRays(): void {
    const rayMat = new THREE.ShaderMaterial({
      uniforms: this.rayUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform float uThreat;
        varying vec2 vUv;

        void main() {
          float beam1 = sin(vUv.x * 24.0 + uTime * 0.35) * 0.5 + 0.5;
          float beam2 = sin(vUv.x * 13.0 - uTime * 0.22 + 1.7) * 0.5 + 0.5;
          float beam3 = sin(vUv.x * 39.0 + uTime * 0.52) * 0.5 + 0.5;
          float shaft = pow(beam1 * 0.55 + beam2 * 0.35 + beam3 * 0.2, 2.2);

          float vFade = smoothstep(0.0, 0.85, vUv.y) * smoothstep(1.0, 0.92, vUv.y);
          float hFade = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x);
          float alpha = shaft * vFade * hFade * 0.22;

          vec3 col = mix(vec3(0.16, 0.79, 0.99), vec3(0.85, 0.24, 0.24), uThreat * 0.55);
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });

    for (let i = 0; i < 11; i++) {
      const plane = new THREE.Mesh(new THREE.PlaneGeometry(46, 36), rayMat);
      plane.position.set(
        (i % 2 === 0 ? -4 : 5) + Math.sin(i * 1.4) * 3,
        6 - i * 0.85,
        -i * 20
      );
      plane.rotation.z = -0.18 + (i % 3) * 0.04;
      plane.rotation.y = (i % 2 === 0 ? 0.14 : -0.14);
      this.scene.add(plane);
    }
  }

  private buildReefCanyon(): void {
    // Organic rocky reef walls framing left & right of the underwater journey (matching step_12 / step_14)
    const reefMat = new THREE.ShaderMaterial({
      uniforms: this.reefUniforms,
      vertexShader: /* glsl */ `
        varying vec3 vWorldPos;
        varying vec3 vNormal;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vNormal = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform float uThreat;
        varying vec3 vWorldPos;
        varying vec3 vNormal;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }

        void main() {
          vec3 lightDir = normalize(vec3(0.28, 0.9, 0.32));
          float diff = max(dot(vNormal, lightDir), 0.0);

          float rockTex = noise(vWorldPos.xz * 0.42) * 0.55 + noise(vWorldPos.xy * 0.95) * 0.45;
          float moss = smoothstep(0.45, 0.85, vNormal.y) * smoothstep(0.35, 0.72, rockTex);

          // Animated underwater caustics projected onto upper reef faces
          float c1 = sin(vWorldPos.x * 0.85 + uTime * 1.1 + sin(vWorldPos.z * 0.55 + uTime * 0.7));
          float c2 = cos(vWorldPos.z * 0.72 - uTime * 0.9 + cos(vWorldPos.x * 0.65));
          float caustics = pow(max(0.0, (c1 * c2) * 0.5 + 0.5), 4.0) * smoothstep(0.1, 0.85, vNormal.y);

          vec3 shadowRock = vec3(0.03, 0.14, 0.25);
          vec3 midRock = vec3(0.09, 0.30, 0.40);
          vec3 coralAlgae = vec3(0.14, 0.45, 0.46);

          vec3 baseColor = mix(shadowRock, midRock, diff * 0.75 + rockTex * 0.3);
          baseColor = mix(baseColor, coralAlgae, moss * 0.62);
          baseColor += vec3(0.18, 0.68, 0.85) * caustics * 0.34;

          // Distance underwater fog blend
          float dist = length(cameraPosition - vWorldPos);
          float fogFactor = 1.0 - exp(-pow(dist * 0.022, 1.8));
          vec3 fogCol = mix(vec3(0.031, 0.245, 0.405), vec3(0.22, 0.04, 0.06), uThreat * 0.65);

          vec3 finalCol = mix(baseColor, fogCol, clamp(fogFactor, 0.0, 1.0));
          gl_FragColor = vec4(finalCol, 1.0);
        }
      `,
    });

    const createWall = (side: -1 | 1) => {
      const geo = new THREE.PlaneGeometry(250, 34, 110, 24);
      const pos = geo.attributes.position;

      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i); // along Z
        const y = pos.getY(i); // vertical
        const t = (x + 125) / 250;
        const splinePt = this.spline.getPoint(THREE.MathUtils.clamp(t, 0, 1));

        // Organic layered reef ledges & caves
        const ridge1 = Math.sin(x * 0.095 + side * 1.4) * 3.8;
        const ridge2 = Math.cos(x * 0.22 + y * 0.28) * 1.7;
        const ridge3 = Math.sin(x * 0.55 + y * 0.7) * 0.65;
        const terrace = Math.sin(y * 0.9) * 0.8;

        // Open canyon in the center, steeper rocky cliffs on edges
        const heightNorm = (y + 17) / 34;
        const wallCurve = (1 - heightNorm) * 4.5;
        const zOffset = ridge1 + ridge2 + ridge3 + terrace + wallCurve;

        const worldZ = 14 - t * 228;
        const worldX = splinePt.x + side * (11.5 + Math.max(0, 6.2 - zOffset * 0.52));
        const worldY = splinePt.y - 8.5 + heightNorm * 16.5 + Math.sin(x * 0.14) * 1.6;

        pos.setXYZ(i, worldX, worldY, worldZ);
      }

      geo.computeVertexNormals();
      const wall = new THREE.Mesh(geo, reefMat);
      this.scene.add(wall);
    };

    createWall(-1);
    createWall(1);

    // Sculpted craggy coral outcrops & sea-fan clusters perched along the ledges
    const coralMat = new THREE.MeshStandardMaterial({
      color: 0x0f415d,
      roughness: 0.92,
      metalness: 0.02,
      flatShading: true,
    });
    const seaFanMat = new THREE.MeshStandardMaterial({
      color: 0x2f7d99,
      roughness: 0.78,
      side: THREE.DoubleSide,
    });

    const baseRockGeo = new THREE.IcosahedronGeometry(1.5, 2);
    const rockPos = baseRockGeo.attributes.position;
    for (let v = 0; v < rockPos.count; v++) {
      const vx = rockPos.getX(v);
      const vy = rockPos.getY(v);
      const vz = rockPos.getZ(v);
      const crag = 0.8 + 0.28 * Math.sin(vx * 3.1 + vy * 2.7) * Math.cos(vz * 3.4);
      rockPos.setXYZ(v, vx * crag, vy * crag * 0.72, vz * crag);
    }
    baseRockGeo.computeVertexNormals();

    for (let i = 0; i < 42; i++) {
      const t = i / 42;
      const pt = this.spline.getPoint(t);
      const side = i % 2 === 0 ? -1 : 1;
      const cluster = new THREE.Group();

      const mound = new THREE.Mesh(baseRockGeo, coralMat);
      const s = 0.9 + (i % 4) * 0.35;
      mound.scale.set(s * 1.45, s * 0.85, s * 1.2);
      mound.rotation.y = i * 1.1;
      cluster.add(mound);

      // Coral sea-fan branches
      for (let b = 0; b < 3; b++) {
        const fan = new THREE.Mesh(
          new THREE.ConeGeometry(0.32 + b * 0.08, 1.45 + (b % 2) * 0.55, 5),
          seaFanMat
        );
        fan.position.set((b - 1) * 0.52, 0.85, (b % 2 - 0.5) * 0.35);
        fan.rotation.z = (b - 1) * 0.28;
        cluster.add(fan);
      }

      cluster.position.set(
        pt.x + side * (10.2 + (i % 3) * 2.2),
        pt.y - 5.4 + (i % 3) * 0.75,
        pt.z + (i % 5) - 2.5
      );
      this.scene.add(cluster);
    }
  }

  private buildFishSchools(): void {
    // Sculpted tropical reef tang silhouette (matching the cyan/yellow fish in step_12.png!)
    const shape = new THREE.Shape();
    shape.moveTo(0.42, 0);
    shape.quadraticCurveTo(0.15, 0.28, -0.18, 0.16);
    shape.lineTo(-0.42, 0.24);
    shape.lineTo(-0.32, 0);
    shape.lineTo(-0.42, -0.24);
    shape.lineTo(-0.18, -0.16);
    shape.quadraticCurveTo(0.15, -0.28, 0.42, 0);

    const extrudeSettings = {
      depth: 0.08,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.03,
      bevelThickness: 0.03,
    };
    const fishGeo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    fishGeo.center();

    const fishMat = new THREE.MeshStandardMaterial({
      color: 0x67d8eb,
      emissive: 0x0b3952,
      emissiveIntensity: 0.45,
      roughness: 0.35,
      metalness: 0.12,
    });

    const count = 210;
    this.fishMesh = new THREE.InstancedMesh(fishGeo, fishMat, count);
    const color = new THREE.Color();

    for (let i = 0; i < count; i++) {
      const t = Math.random();
      const pt = this.spline.getPoint(t);
      const schoolOffset = new THREE.Vector3(
        (Math.random() - 0.5) * 18,
        (Math.random() - 0.35) * 9,
        (Math.random() - 0.5) * 12
      );

      this.fishList.push({
        basePos: pt.clone().add(schoolOffset),
        speed: 0.25 + Math.random() * 0.45,
        orbitRadius: 1.8 + Math.random() * 4.2,
        phase: Math.random() * Math.PI * 2,
        scale: 0.42 + Math.random() * 0.52,
        dir: Math.random() > 0.5 ? 1 : -1,
      });

      // Reef blue tang & pale cyan-gold variations
      if (i % 5 === 0) {
        color.setHex(0xa8eefc);
      } else if (i % 7 === 0) {
        color.setHex(0xd4e878);
      } else {
        color.setHex(0x4bc5e3);
      }
      this.fishMesh.setColorAt(i, color);
    }

    this.fishMesh.instanceMatrix.needsUpdate = true;
    if (this.fishMesh.instanceColor) this.fishMesh.instanceColor.needsUpdate = true;
    this.scene.add(this.fishMesh);
  }

  private buildMantaRays(): void {
    const mantaShape = new THREE.Shape();
    mantaShape.moveTo(0, 1.3);
    mantaShape.quadraticCurveTo(0.8, 0.9, 2.8, 0.1);
    mantaShape.quadraticCurveTo(1.2, -0.5, 0.25, -1.2);
    mantaShape.lineTo(0, -3.4);
    mantaShape.lineTo(-0.25, -1.2);
    mantaShape.quadraticCurveTo(-1.2, -0.5, -2.8, 0.1);
    mantaShape.quadraticCurveTo(-0.8, 0.9, 0, 1.3);

    const mantaGeo = new THREE.ShapeGeometry(mantaShape, 12);
    mantaGeo.rotateX(-Math.PI / 2);

    const mantaMat = new THREE.ShaderMaterial({
      uniforms: this.waterUniforms,
      side: THREE.DoubleSide,
      transparent: true,
      vertexShader: /* glsl */ `
        uniform float uTime;
        varying float vWing;
        void main() {
          vec3 pos = position;
          float wingDist = abs(pos.x);
          pos.y += sin(uTime * 2.1 - wingDist * 1.1) * wingDist * 0.22;
          vWing = clamp(wingDist / 2.8, 0.0, 1.0);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        varying float vWing;
        void main() {
          vec3 col = mix(vec3(0.06, 0.28, 0.45), vec3(0.28, 0.69, 0.85), vWing * 0.55);
          gl_FragColor = vec4(col, 0.78);
        }
      `,
    });

    const stops = [0.22, 0.44, 0.66, 0.84];
    stops.forEach((t, idx) => {
      const pt = this.spline.getPoint(t);
      const mesh = new THREE.Mesh(mantaGeo, mantaMat);
      const scale = 1.05 + (idx % 2) * 0.45;
      mesh.scale.setScalar(scale);
      this.scene.add(mesh);

      this.mantaList.push({
        mesh,
        basePos: new THREE.Vector3(pt.x + (idx % 2 === 0 ? -5 : 5), pt.y + 1.8, pt.z - 6),
        phase: idx * 1.8,
        radius: 5.5 + idx * 0.9,
        speed: 0.22 + idx * 0.04,
      });
    });
  }

  private buildMarineSnow(): void {
    const count = 5200;
    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const t = Math.random();
      const pt = this.spline.getPoint(t);
      positions[i * 3] = pt.x + (Math.random() - 0.5) * 34;
      positions[i * 3 + 1] = pt.y + (Math.random() - 0.45) * 24;
      positions[i * 3 + 2] = pt.z + (Math.random() - 0.5) * 28;

      seeds[i * 3] = Math.random() * Math.PI * 2;
      seeds[i * 3 + 1] = 0.4 + Math.random() * 1.6;
      seeds[i * 3 + 2] = Math.random();
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 3));

    const mat = new THREE.ShaderMaterial({
      uniforms: this.particleUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */ `
        uniform float uTime;
        uniform float uPixelRatio;
        attribute vec3 aSeed;
        varying float vAlpha;
        varying float vTint;

        void main() {
          vec3 pos = position;
          pos.x += sin(uTime * 0.35 + aSeed.x + pos.z * 0.05) * 0.85;
          pos.y += cos(uTime * 0.28 + aSeed.x * 1.3) * 0.65;
          pos.z += sin(uTime * 0.22 + aSeed.x) * 0.55;

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          float dist = -mvPosition.z;

          gl_PointSize = clamp((24.0 * aSeed.y * uPixelRatio) / max(dist, 2.0), 1.2, 9.0);
          vAlpha = smoothstep(55.0, 8.0, dist) * smoothstep(0.8, 4.5, dist) * (0.32 + 0.35 * sin(uTime * 1.2 + aSeed.x));
          vTint = aSeed.z;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uThreat;
        varying float vAlpha;
        varying float vTint;

        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float soft = smoothstep(0.5, 0.05, d);

          vec3 cyan = vec3(0.58, 0.90, 0.99);
          vec3 currentBlue = vec3(0.18, 0.68, 1.0);
          vec3 baseCol = mix(currentBlue, cyan, vTint);
          vec3 threatCol = vec3(0.99, 0.35, 0.35);

          vec3 col = mix(baseCol, threatCol, uThreat * 0.65);
          gl_FragColor = vec4(col, soft * vAlpha);
        }
      `,
    });

    const points = new THREE.Points(geo, mat);
    this.scene.add(points);
  }

  private bindEvents(): void {
    window.addEventListener('resize', this.onResize);
    window.addEventListener('mousemove', this.onMouseMove, { passive: true });
  }

  private onResize = (): void => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
    this.particleUniforms.uPixelRatio.value = Math.min(window.devicePixelRatio, 2);
  };

  private onMouseMove = (e: MouseEvent): void => {
    this.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    this.mouseY = (e.clientY / window.innerHeight) * 2 - 1;
  };

  private animate = (): void => {
    if (this.disposed) return;
    this.rafId = requestAnimationFrame(this.animate);

    const elapsed = this.clock.getElapsedTime();

    // Smooth camera spline interpolation & mouse parallax
    this.currentProgress += (this.targetProgress - this.currentProgress) * 0.055;
    this.smoothMouseX += (this.mouseX - this.smoothMouseX) * 0.03;
    this.smoothMouseY += (this.mouseY - this.smoothMouseY) * 0.03;
    this.threatLevel += (this.targetThreatLevel - this.threatLevel) * 0.05;

    // Update shader uniforms
    this.waterUniforms.uTime.value = elapsed;
    this.waterUniforms.uThreat.value = this.threatLevel;
    this.rayUniforms.uTime.value = elapsed;
    this.rayUniforms.uThreat.value = this.threatLevel;
    this.particleUniforms.uTime.value = elapsed;
    this.particleUniforms.uThreat.value = this.threatLevel;
    this.reefUniforms.uTime.value = elapsed;
    this.reefUniforms.uThreat.value = this.threatLevel;

    // Shift underwater depth palette from sunlit shallows (#0b5685) -> deep sapphire (#032541) -> optional crimson threat
    const shallowBg = new THREE.Color(0x0b5482);
    const deepBg = new THREE.Color(0x032541);
    const threatBg = new THREE.Color(0x3a0c12);
    const depthBg = shallowBg.clone().lerp(deepBg, this.currentProgress);
    depthBg.lerp(threatBg, this.threatLevel * 0.55);

    (this.scene.background as THREE.Color).copy(depthBg);
    this.fog.color.copy(depthBg);
    this.fog.density = 0.0155 + this.currentProgress * 0.0085;

    // Position camera on spline
    const p = THREE.MathUtils.clamp(this.currentProgress, 0.001, 0.992);
    const camPos = this.spline.getPointAt(p);
    const lookTarget = this.spline.getPointAt(Math.min(0.999, p + 0.035));

    this.camera.position.set(
      camPos.x + this.smoothMouseX * 1.15,
      camPos.y - this.smoothMouseY * 0.65 + Math.sin(elapsed * 0.65) * 0.14,
      camPos.z
    );
    this.camera.lookAt(
      lookTarget.x + this.smoothMouseX * 2.1,
      lookTarget.y - this.smoothMouseY * 0.9,
      lookTarget.z
    );

    // Animate fish schools smoothly
    for (let i = 0; i < this.fishList.length; i++) {
      const f = this.fishList[i];
      const angle = elapsed * f.speed * f.dir + f.phase;
      const x = f.basePos.x + Math.cos(angle) * f.orbitRadius;
      const y = f.basePos.y + Math.sin(angle * 1.4) * 0.7;
      const z = f.basePos.z + Math.sin(angle) * f.orbitRadius;

      this.dummy.position.set(x, y, z);
      const heading = Math.atan2(
        Math.cos(angle) * f.dir,
        -Math.sin(angle) * f.dir
      );
      this.dummy.rotation.set(
        0,
        heading + Math.sin(elapsed * 7.5 + f.phase) * 0.12,
        Math.sin(angle) * 0.08
      );
      this.dummy.scale.setScalar(f.scale);
      this.dummy.updateMatrix();
      this.fishMesh.setMatrixAt(i, this.dummy.matrix);
    }
    this.fishMesh.instanceMatrix.needsUpdate = true;

    // Animate gliding manta rays
    for (const m of this.mantaList) {
      const a = elapsed * m.speed + m.phase;
      const nx = m.basePos.x + Math.cos(a) * m.radius;
      const ny = m.basePos.y + Math.sin(a * 1.6) * 0.8;
      const nz = m.basePos.z + Math.sin(a) * m.radius * 0.65;
      m.mesh.position.set(nx, ny, nz);
      m.mesh.rotation.y = -a + Math.PI;
      m.mesh.rotation.z = Math.sin(a) * 0.16;
    }

    this.renderer.render(this.scene, this.camera);
  };
}

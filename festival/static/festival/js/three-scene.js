export function startThreeScene(getState) {
  const THREE = window.THREE;
  if (!THREE) {
    document.body.classList.add("webgl-unavailable");
    console.error("Three.js did not load; showing the static underwater background.");
    return;
  }

  try {
  function createSculptedShellGeometry() {
    const turns = 3.1 * Math.PI;
    const segU = 240;
    const segV = 40;
    const positions = [];
    const coords = [];
    const indices = [];

    for (let i = 0; i <= segU; i++) {
      const u = i / segU;
      const theta = u * turns;
      const spiralR = 0.09 * Math.exp(0.25 * theta);
      const scallop = 1.0 + 0.14 * Math.sin(theta * 14.0);
      const tubeR = spiralR * 0.56 * scallop;
      const cx = spiralR * Math.cos(theta);
      const cy = spiralR * Math.sin(theta);

      for (let j = 0; j <= segV; j++) {
        const v = j / segV;
        const phi = (v - 0.5) * Math.PI * 1.55;
        const rib = 1.0 + 0.09 * Math.cos(phi * 16.0 + theta * 2.0);
        const radialOffset = Math.cos(phi) * tubeR * rib;
        const depthOffset = Math.sin(phi) * tubeR * 0.72 * rib;

        const px = cx + Math.cos(theta) * radialOffset;
        const py = cy + Math.sin(theta) * radialOffset;
        const pz = depthOffset + (u - 0.5) * 0.14;

        positions.push(px, py, pz);
        coords.push(u, v);
      }
    }

    for (let i = 0; i < segU; i++) {
      for (let j = 0; j < segV; j++) {
        const a = i * (segV + 1) + j;
        const b = a + segV + 1;
        indices.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute("aUv", new THREE.Float32BufferAttribute(coords, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  function gl() {
    const cv = document.querySelector("#gl");
    if (!cv) throw new Error("The WebGL canvas #gl is missing.");
    const R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
    R.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

    const S = new THREE.Scene();
    const C = new THREE.PerspectiveCamera(45, 1, .1, 60);
    C.position.z = 7;

    const U = {
      uT: { value: 0 },
      uD: { value: 0 },
      uR: { value: new THREE.Vector2(1, 1) },
      uM: { value: new THREE.Vector2() }
    };

    const bg = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      new THREE.ShaderMaterial({
        uniforms: U,
        depthTest: false,
        depthWrite: false,
        vertexShader: "varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,.9999,1.);}",
        fragmentShader: `precision highp float;varying vec2 vUv;uniform float uT,uD;uniform vec2 uR,uM;
          float cs(vec2 p){float v=0.;vec2 q=p;for(int i=0;i<3;i++){q+=vec2(sin(q.y*1.5+uT*.5),cos(q.x*1.3-uT*.4))*.5;v+=pow(1.-abs(sin(q.x*2.1)+sin(q.y*2.1))*.5,8.);}return v;}
          void main(){vec2 uv=vUv,p=(uv-.5)*vec2(uR.x/uR.y,1.);float d=uD+(1.-uv.y)*.3;
          vec3 col=mix(vec3(0.,.3,.4),vec3(.01,.1,.2),smoothstep(0.,.45,d));col=mix(col,vec3(.004,.016,.04),smoothstep(.3,1.,d));
          float k=p.x-p.y*.5+uM.x*.15,ry=(sin(k*10.+uT*.2)*.5+.5)*(sin(k*23.-uT*.15)*.5+.5);float lit=max(0.,1.-uD*1.8);
          col+=vec3(.1,.6,.65)*ry*.24*lit*smoothstep(-.4,.5,uv.y);col+=vec3(.2,.9,.85)*cs(p*2.+vec2(uM.x,uT*.05))*.08*max(0.,1.-uD*2.2)*uv.y;
          col*=1.-dot(p,p)*.55;gl_FragColor=vec4(col,1.);}`
      })
    );
    bg.frustumCulled = false;
    bg.renderOrder = -1;
    S.add(bg);

    const shellGeo = createSculptedShellGeometry();
    const shellMat = new THREE.ShaderMaterial({
      uniforms: {
        uT: U.uT,
        uD: U.uD
      },
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.NormalBlending,
      vertexShader: `
        attribute vec2 aUv;
        varying vec2 vUv;
        varying vec3 vNormalView;
        varying vec3 vPosView;
        varying vec3 vLocalPos;
        void main() {
          vUv = aUv;
          vLocalPos = position;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vPosView = -mvPosition.xyz;
          vNormalView = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        precision highp float;
        varying vec2 vUv;
        varying vec3 vNormalView;
        varying vec3 vPosView;
        varying vec3 vLocalPos;
        uniform float uT;
        uniform float uD;

        void main() {
          vec3 N = normalize(vNormalView);
          vec3 V = normalize(vPosView);
          float ndotv = abs(dot(N, V));
          float fresnel = pow(1.0 - ndotv, 2.2);

          float rad = length(vLocalPos.xy);
          float ang = atan(vLocalPos.y, vLocalPos.x);
          float spiralWave = sin(ang * 3.0 - log(max(rad, 0.04)) * 11.0 + uT * 1.1) * 0.5 + 0.5;
          float ribPulse = abs(sin(vUv.x * 88.0)) * abs(cos(vUv.y * 12.56637));

          vec3 abyssBlue = vec3(0.02, 0.16, 0.34);
          vec3 cyanGlow  = vec3(0.30, 0.93, 0.91);
          vec3 warmGold  = vec3(0.91, 0.72, 0.35);

          vec3 baseCol = mix(abyssBlue, cyanGlow, smoothstep(0.15, 0.95, spiralWave) * 0.65 + ribPulse * 0.25);
          baseCol = mix(baseCol, warmGold, pow(ribPulse, 3.0) * 0.55 + fresnel * 0.28);

          float edgeFade = smoothstep(0.0, 0.14, vUv.x) * smoothstep(1.0, 0.88, vUv.x);
          float rimBlend = mix(0.55, 0.88, clamp(ndotv * 0.7 + fresnel * 0.45, 0.0, 1.0));
          float depthDim = mix(0.86, 0.52, clamp(uD * 0.75, 0.0, 1.0));
          float alpha = edgeFade * rimBlend * depthDim;

          vec3 glow = baseCol * (0.85 + 0.35 * sin(uT * 1.4 + rad * 4.0));
          gl_FragColor = vec4(glow, alpha);
        }
      `
    });

    const sh = new THREE.Group();
    sh.add(new THREE.Mesh(shellGeo, shellMat));
    S.add(sh);

    const mobile = window.matchMedia("(max-width: 600px)").matches;
    const lowPower =
      mobile ||
      (typeof navigator.deviceMemory === "number" && navigator.deviceMemory <= 4) ||
      (typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency <= 4);
    const simpleBubbles = lowPower;
    const M = simpleBubbles ? 260 : 700;
    const pa = new Float32Array(M * 3);
    const bubbleSizes = new Float32Array(M);
    const bubbleOpacities = new Float32Array(M);
    const bubbleTones = new Float32Array(M);
    const bubbleRiseSpeeds = new Float32Array(M);
    const bubbleDriftSpeeds = new Float32Array(M);
    const bubbleWobblePhases = new Float32Array(M);
    const bubbleWobbleRates = new Float32Array(M);
    const bubbleWobbleAmplitudes = new Float32Array(M);
    const bubbleBaseX = new Float32Array(M);
    const bubbleBirthTimes = new Float32Array(M);
    for (let i = 0; i < M; i++) {
      pa[i * 3] = bubbleBaseX[i] = (Math.random() - .5) * 22;
      pa[i * 3 + 1] = (Math.random() - .5) * 14;
      pa[i * 3 + 2] = Math.random() * 10 - 5;
      bubbleSizes[i] = .16 * .4 * (.72 + Math.random() * .56);
      bubbleOpacities[i] = .68 + Math.random() * .27;
      bubbleTones[i] = Math.random();
      bubbleRiseSpeeds[i] = .22 + Math.random() * .30;
      bubbleDriftSpeeds[i] = (Math.random() - .5) * .07;
      bubbleWobblePhases[i] = Math.random() * Math.PI * 2;
      bubbleWobbleRates[i] = .35 + Math.random() * .75;
      bubbleWobbleAmplitudes[i] = .025 + Math.random() * .07;
    }

    const pg = new THREE.BufferGeometry();
    pg.setAttribute("position", new THREE.BufferAttribute(pa, 3));
    pg.setAttribute("aSize", new THREE.BufferAttribute(bubbleSizes, 1));
    pg.setAttribute("aOpacity", new THREE.BufferAttribute(bubbleOpacities, 1));
    pg.setAttribute("aTone", new THREE.BufferAttribute(bubbleTones, 1));
    const bubbleMaterial = new THREE.ShaderMaterial({
      uniforms: { uViewportHeight: { value: 1 } },
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      vertexShader: `
        attribute float aSize;
        attribute float aOpacity;
        attribute float aTone;
        uniform float uViewportHeight;
        varying float vOpacity;
        varying float vTone;
        void main() {
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          gl_PointSize = min(
            aSize * uViewportHeight * 0.5 * projectionMatrix[1][1] / max(0.1, -mvPosition.z),
            64.0
          );
          vOpacity = aOpacity;
          vTone = aTone;
        }
      `,
      fragmentShader: `
        precision highp float;
        varying float vOpacity;
        varying float vTone;
        void main() {
          vec2 p = gl_PointCoord * 2.0 - 1.0;
          float r = length(p);
          if (r >= 1.0) discard;

          float sphereDepth = sqrt(max(0.0, 1.0 - r * r));
          float fresnel = pow(1.0 - sphereDepth, 2.2);
          float edge = smoothstep(0.55, 0.96, r);
          ${simpleBubbles
            ? "float rim = edge * 0.62;"
            : `vec2 rimDirection = normalize(p + vec2(0.0001));
          float edgeLight = max(0.0, dot(rimDirection, normalize(vec2(-0.58, 0.72))));
          float rim = edge * (0.22 + 0.78 * edgeLight);`}

          vec2 highlightOffset = p - vec2(-0.34, 0.40);
          float highlight = exp(-dot(highlightOffset * vec2(1.25, 1.55), highlightOffset * vec2(1.25, 1.55)) * 29.0);
          float softHighlight = exp(-dot(highlightOffset, highlightOffset) * 10.0);
          float secondaryReflection = ${simpleBubbles
            ? "0.0"
            : "exp(-dot((p - vec2(0.38, -0.34)) * 2.2, (p - vec2(0.38, -0.34)) * 2.2) * 11.0)"};

          vec3 coolRim = mix(vec3(0.12, 0.43, 0.60), vec3(0.24, 0.66, 0.80), vTone);
          vec3 color = coolRim * (0.34 + 0.24 * sphereDepth);
          color += vec3(0.20, 0.66, 0.82) * fresnel * 0.40;
          color += vec3(0.28, 0.78, 0.96) * rim * 1.30;
          color += vec3(0.84, 0.96, 1.0) * highlight * 0.88;
          color += vec3(0.42, 0.78, 0.90) * softHighlight * 0.20;
          color += vec3(0.26, 0.66, 0.82) * secondaryReflection * 0.28;

          float centerTransmission = 1.0 - smoothstep(0.20, 0.92, r);
          float alpha = min(
            (0.035 + centerTransmission * 0.075 + fresnel * 0.24 +
              rim * 0.62 + highlight * 0.48 + softHighlight * 0.08 +
              secondaryReflection * 0.10) * vOpacity,
            0.88
          );
          alpha *= 1.0 - smoothstep(0.97, 1.0, r);
          gl_FragColor = vec4(color, alpha);
        }
      `
    });
    const pts = new THREE.Points(pg, bubbleMaterial);
    S.add(pts);

    function rs() {
      const w = window.innerWidth, h = window.innerHeight;
      R.setSize(w, h, false);
      C.aspect = w / h;
      C.updateProjectionMatrix();
      U.uR.value.set(w, h);
      bubbleMaterial.uniforms.uViewportHeight.value = h * R.getPixelRatio();
    }
    rs();
    window.addEventListener("resize", rs);

    let sp = 0, cx = 0, cy = 0, sc = 1.6, ro = 0, t0 = performance.now(), lastFrameTime = t0, raf = null;
    cv.addEventListener("webglcontextlost", event => {
      event.preventDefault();
      document.body.classList.add("webgl-unavailable");
      console.error("WebGL context was lost; showing the static underwater background.");
      if (raf !== null) {
        cancelAnimationFrame(raf);
        raf = null;
      }
    });
    cv.addEventListener("webglcontextrestored", () => {
      document.body.classList.remove("webgl-unavailable");
      if (!document.hidden && raf === null) raf = requestAnimationFrame(loop);
    });

    function loop() {
      const now = performance.now();
      const t = (now - t0) / 1000;
      const dt = Math.min(.05, Math.max(0, (now - lastFrameTime) / 1000));
      lastFrameTime = now;
      const { home, mx, my, RM } = getState();
      const H = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = window.scrollY / H, asp = C.aspect;
      const tgt = home ? Math.min(1, window.scrollY / (window.innerHeight * .8)) : 1;
      sp += (tgt - sp) * .06;

      const hw = 2.9 * asp * (asp < 1 ? .55 : .8);
      cx += ((sp * hw) - cx) * .08;
      cy += ((-.1 * sp + Math.sin(t * .4) * .12 - p * .6) - cy) * .08;
      sc += ((1.35 - sp * .55) - sc) * .08;

      sh.position.set(cx, cy, -1.6 + sp * 2);
      sh.scale.setScalar(sc * 0.96);
      if (!RM) ro += 0.0018;
      sh.rotation.set(-0.35 + my * 0.45, mx * 0.8 + Math.sin(t * 0.3) * 0.14, ro);

      for (let i = 0; i < M; i++) {
        const j = i * 3;
        if (!RM) {
          const age = t - bubbleBirthTimes[i];
          pa[j + 1] += bubbleRiseSpeeds[i] * dt;
          pa[j] = bubbleBaseX[i] + bubbleDriftSpeeds[i] * age +
            Math.sin(t * bubbleWobbleRates[i] + bubbleWobblePhases[i]) * bubbleWobbleAmplitudes[i];
          if (pa[j + 1] > 7) {
            pa[j + 1] = -7;
            bubbleBaseX[i] = (Math.random() - .5) * 22;
            bubbleBirthTimes[i] = t;
            bubbleRiseSpeeds[i] = .22 + Math.random() * .30;
            bubbleDriftSpeeds[i] = (Math.random() - .5) * .07;
          }
        }
      }
      pg.attributes.position.needsUpdate = true;
      pts.rotation.y = mx * .08;

      C.position.x += (mx * .6 - C.position.x) * .04;
      C.position.y += (-my * .4 - C.position.y) * .04;
      C.lookAt(0, 0, 0);

      U.uT.value = t;
      U.uD.value = p;
      U.uM.value.set(mx, my);
      document.querySelector("#dm").textContent = "− " + Math.round(p * 11000).toLocaleString() + " m";
      R.render(S, C);
      raf = requestAnimationFrame(loop);
    }

    raf = requestAnimationFrame(loop);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && raf) { cancelAnimationFrame(raf); raf = null; }
      else if (!document.hidden && !raf) raf = requestAnimationFrame(loop);
    });
  }
    gl();
  } catch (error) {
    document.body.classList.add("webgl-unavailable");
      console.error("WebGL background initialization failed; showing the static underwater background.", error);
  }
}

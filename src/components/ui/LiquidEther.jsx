import React, { useRef, useEffect } from 'react';

/**
 * LiquidEther - Updated for Dark Space Theme.
 * Now features a starry/nebula vibe and stronger mouse interaction.
 */
export const LiquidEther = ({
    colors = ['#020010', '#1F1235', '#0F172A'], // Default to Dark Space
    mouseForce = 24,
    autoDemo = false, // Disable auto demo for stronger user control
    resolution = 0.5,
    className
}) => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const gl = canvas.getContext('webgl');
        if (!gl) return;

        const vsSource = `
            attribute vec2 a_position;
            varying vec2 v_uv;
            void main() {
                v_uv = a_position * 0.5 + 0.5;
                gl_Position = vec4(a_position, 0.0, 1.0);
            }
        `;

        // Updated Fragment Shader for Space Theme
        const fsSource = `
            precision mediump float;
            varying vec2 v_uv;
            uniform float u_time;
            uniform vec2 u_resolution;
            uniform vec2 u_mouse;
            uniform vec3 u_color1;
            uniform vec3 u_color2;
            uniform vec3 u_color3;

            // Simplex noise
            vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
            float snoise(vec2 v){
                const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                        -0.577350269189626, 0.024390243902439);
                vec2 i  = floor(v + dot(v, C.yy) );
                vec2 x0 = v -   i + dot(i, C.xx);
                vec2 i1;
                i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
                vec4 x12 = x0.xyxy + C.xxzz;
                x12.xy -= i1;
                i = mod(i, 289.0);
                vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
                + i.x + vec3(0.0, i1.x, 1.0 ));
                vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
                m = m*m ;
                m = m*m ;
                vec3 x = 2.0 * fract(p * C.www) - 1.0;
                vec3 h = abs(x) - 0.5;
                vec3 ox = floor(x + 0.5);
                vec3 a0 = x - ox;
                m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
                vec3 g;
                g.x  = a0.x  * x0.x  + h.x  * x0.y;
                g.yz = a0.yz * x12.xz + h.yz * x12.yw;
                return 130.0 * dot(m, g);
            }

            void main() {
                vec2 uv = gl_FragCoord.xy / u_resolution.xy;
                // Correct aspect ratio for circular interactions
                uv.x *= u_resolution.x / u_resolution.y;
                vec2 mouse = u_mouse;
                mouse.x *= u_resolution.x / u_resolution.y;

                // Mouse influence
                vec2 mouseDist = uv - mouse;
                float dist = length(mouseDist);
                // Larger, softer mouse glow for "space exploration" feel
                float mouseInteraction = smoothstep(0.5, 0.0, dist) * 0.8; 

                // Noise flow
                float time = u_time * 0.15;
                float n1 = snoise(uv * 2.0 + vec2(time * 0.3, time * 0.1));
                float n2 = snoise(uv * 4.0 - vec2(time * 0.4 + mouseInteraction * 0.5, time * 0.3));
                float n3 = snoise(uv * 3.0 + n1 + n2);

                // Dark Space Color mixing
                vec3 color = mix(u_color1, u_color2, n1 * 0.5 + 0.5);
                color = mix(color, u_color3, n2 * 0.5 + 0.5);
                
                // Add "Nebula" glow at mouse position
                vec3 mouseGlowColor = vec3(0.4, 0.6, 1.0); // Light Blue glow
                color += mouseGlowColor * mouseInteraction * 0.4;

                // Add "Stars" (high frequency noise)
                float stars = pow(snoise(uv * 20.0 + time), 20.0) * 0.5;
                color += vec3(stars);

                // Vignette for deep space feel
                float vignette = smoothstep(1.5, 0.5, length(uv - vec2(0.5 * u_resolution.x/u_resolution.y, 0.5)));
                color *= vignette;

                gl_FragColor = vec4(color, 1.0);
            }
        `;

        // Shader setup helpers...
        const createShader = (type, source) => {
            const shader = gl.createShader(type);
            gl.shaderSource(shader, source);
            gl.compileShader(shader);
            if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
                gl.deleteShader(shader);
                return null;
            }
            return shader;
        };

        const program = gl.createProgram();
        const vs = createShader(gl.VERTEX_SHADER, vsSource);
        const fs = createShader(gl.FRAGMENT_SHADER, fsSource);
        gl.attachShader(program, vs);
        gl.attachShader(program, fs);
        gl.linkProgram(program);
        gl.useProgram(program);

        const buffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
            -1, -1, 1, -1, -1, 1,
            -1, 1, 1, -1, 1, 1
        ]), gl.STATIC_DRAW);

        const positionLocation = gl.getAttribLocation(program, "a_position");
        gl.enableVertexAttribArray(positionLocation);
        gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

        const timeLoc = gl.getUniformLocation(program, "u_time");
        const resLoc = gl.getUniformLocation(program, "u_resolution");
        const mouseLoc = gl.getUniformLocation(program, "u_mouse");
        const color1Loc = gl.getUniformLocation(program, "u_color1");
        const color2Loc = gl.getUniformLocation(program, "u_color2");
        const color3Loc = gl.getUniformLocation(program, "u_color3");

        const hexToRgb = (hex) => {
            const r = parseInt(hex.slice(1, 3), 16) / 255;
            const g = parseInt(hex.slice(3, 5), 16) / 255;
            const b = parseInt(hex.slice(5, 7), 16) / 255;
            return [r, g, b];
        };
        const c1 = hexToRgb(colors[0]);
        const c2 = hexToRgb(colors[1]);
        const c3 = hexToRgb(colors[2]);

        gl.uniform3fv(color1Loc, c1);
        gl.uniform3fv(color2Loc, c2);
        gl.uniform3fv(color3Loc, c3);

        let frameId;
        const startTime = Date.now();
        let mouseX = 0.5, mouseY = 0.5;

        // Enhanced mouse tracking
        const handleMouseMove = (e) => {
            const rect = canvas.getBoundingClientRect();
            mouseX = (e.clientX - rect.left) / rect.width;
            mouseY = 1.0 - (e.clientY - rect.top) / rect.height;
        };
        window.addEventListener('mousemove', handleMouseMove);

        const resize = () => {
            const dpr = window.devicePixelRatio || 1;
            canvas.width = window.innerWidth * dpr * resolution;
            canvas.height = window.innerHeight * dpr * resolution;
            gl.viewport(0, 0, canvas.width, canvas.height);
            gl.uniform2f(resLoc, canvas.width, canvas.height);
        };
        window.addEventListener('resize', resize);
        resize();

        const render = () => {
            const time = (Date.now() - startTime) * 0.001;
            gl.uniform1f(timeLoc, time);
            gl.uniform2f(mouseLoc, mouseX, mouseY);
            gl.drawArrays(gl.TRIANGLES, 0, 6);
            frameId = requestAnimationFrame(render);
        };
        render();

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(frameId);
        };
    }, [colors, resolution, autoDemo]);

    return (
        <canvas
            ref={canvasRef}
            className={`fixed inset-0 w-full h-full pointer-events-none z-0 ${className}`}
        />
    );
};

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useLenis } from 'lenis/react';
import { buildThreeHeroScene } from '../utils/threeHeroBuilder';

interface ThreeHeroCanvasProps {
  onBallClick?: () => void;
  onBallHoverChange?: (isHovered: boolean) => void;
}

export const ThreeHeroCanvas: React.FC<ThreeHeroCanvasProps> = ({
  onBallClick,
  onBallHoverChange,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const clickCallbackRef = useRef(onBallClick);
  const hoverCallbackRef = useRef(onBallHoverChange);
  const scrollDataRef = useRef({ scroll: 0, velocity: 0 });

  useLenis((lenis) => {
    scrollDataRef.current.scroll = lenis.scroll;
    scrollDataRef.current.velocity = lenis.velocity;
  });

  useEffect(() => {
    clickCallbackRef.current = onBallClick;
  }, [onBallClick]);

  useEffect(() => {
    hoverCallbackRef.current = onBallHoverChange;
  }, [onBallHoverChange]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const {
      scene,
      camera,
      renderer,
      pokeGroup,
      buttonMesh,
      buttonMat,
      shockwaveMesh,
      shockwaveMat,
      particleSystem,
      ballMeshes,
    } = buildThreeHeroScene(container);

    const buttonBaseZ = 2.02;
    let buttonPressImpulse = 0.0;
    let buttonActivation = 0.0;
    let buttonHoverActivation = 0.0;

    const whiteColor = new THREE.Color(0xffffff);
    const activeRedColor = new THREE.Color(0xef4444);
    const idleEmissive = new THREE.Color(0x60a5fa);
    const activeEmissive = new THREE.Color(0xff1122);

    let targetRotationX = 0.25;
    let targetRotationY = -0.35;
    let scaleImpulse = 1.0;
    let jumpImpulse = 0.0;
    let shockwaveScale = 1.0;
    let shockwaveOpacity = 0.0;

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2(-999, -999);
    let isMouseInside = false;
    let isButtonHovered = false;
    let isBallHoveredState = false;
    let hoverLeaveTimeout: number | null = null;

    const handleMouseMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const normX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const normY = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
      targetRotationY = normX * 0.8;
      targetRotationX = -normY * 0.55 + 0.2;

      if (
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom
      ) {
        isMouseInside = true;
        mouse.x = normX;
        mouse.y = normY;
      } else {
        isMouseInside = false;
      }
    };

    const handleMouseLeave = () => {
      isMouseInside = false;
      isButtonHovered = false;
      if (hoverLeaveTimeout !== null) {
        clearTimeout(hoverLeaveTimeout);
        hoverLeaveTimeout = null;
      }
      if (isBallHoveredState) {
        isBallHoveredState = false;
        hoverCallbackRef.current?.(false);
      }
    };

    const handleClick = () => {
      scaleImpulse = 1.28;
      jumpImpulse = 0.5;
      shockwaveScale = 0.8;
      shockwaveOpacity = 0.9;
      shockwaveMat.color.setHex(0xff3344);
      buttonPressImpulse = 0.08;
      buttonActivation = 1.0;
      clickCallbackRef.current?.();
    };

    window.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);
    container.addEventListener('click', handleClick);

    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();
      const { scroll, velocity } = scrollDataRef.current;

      let currentBallHover = false;
      if (isMouseInside) {
        raycaster.setFromCamera(mouse, camera);
        currentBallHover = raycaster.intersectObjects(ballMeshes, false).length > 0;
        isButtonHovered = raycaster.intersectObject(buttonMesh, false).length > 0;
      } else {
        currentBallHover = false;
        isButtonHovered = false;
      }

      if (currentBallHover) {
        if (hoverLeaveTimeout !== null) {
          clearTimeout(hoverLeaveTimeout);
          hoverLeaveTimeout = null;
        }
        if (!isBallHoveredState) {
          isBallHoveredState = true;
          hoverCallbackRef.current?.(true);
        }
      } else if (isBallHoveredState && hoverLeaveTimeout === null) {
        hoverLeaveTimeout = window.setTimeout(() => {
          isBallHoveredState = false;
          hoverCallbackRef.current?.(false);
          hoverLeaveTimeout = null;
        }, 120);
      }

      const targetHover = isButtonHovered ? 1.0 : 0.0;
      buttonHoverActivation += (targetHover - buttonHoverActivation) * 0.12;

      const velocityTilt = Math.max(-0.35, Math.min(0.35, velocity * 0.005));
      const scrollRotationY = scroll * 0.001;

      pokeGroup.position.y = Math.sin(elapsedTime * 1.4) * 0.12 + jumpImpulse;
      jumpImpulse *= 0.88;

      pokeGroup.scale.x += (scaleImpulse - pokeGroup.scale.x) * 0.16;
      pokeGroup.scale.y += ((1 / scaleImpulse) - pokeGroup.scale.y) * 0.16;
      pokeGroup.scale.z += (scaleImpulse - pokeGroup.scale.z) * 0.16;
      scaleImpulse += (1.0 - scaleImpulse) * 0.1;

      pokeGroup.rotation.y += (targetRotationY + scrollRotationY - pokeGroup.rotation.y) * 0.06;
      pokeGroup.rotation.x += (targetRotationX + velocityTilt - pokeGroup.rotation.x) * 0.06;
      pokeGroup.rotation.y += 0.0025;

      if (shockwaveOpacity > 0.01) {
        shockwaveScale += 0.09;
        shockwaveOpacity *= 0.91;
        shockwaveMesh.scale.set(shockwaveScale, shockwaveScale, 1);
        shockwaveMat.opacity = shockwaveOpacity;
      } else {
        shockwaveMat.opacity = 0;
      }

      particleSystem.rotation.y = -elapsedTime * 0.16;
      particleSystem.rotation.x = Math.sin(elapsedTime * 0.35) * 0.08;

      buttonPressImpulse += (0 - buttonPressImpulse) * 0.14;
      buttonMesh.position.z = buttonBaseZ - buttonPressImpulse - buttonHoverActivation * 0.02;

      const totalActivation = Math.min(1.0, buttonActivation + buttonHoverActivation);
      buttonMat.color.lerpColors(whiteColor, activeRedColor, totalActivation);
      buttonMat.emissive.lerpColors(idleEmissive, activeEmissive, totalActivation);
      const idlePulse = 0.35 + Math.sin(elapsedTime * 2.8) * 0.22;
      buttonMat.emissiveIntensity = idlePulse * (1 - totalActivation) + totalActivation * 2.5;
      buttonActivation += (0 - buttonActivation) * 0.045;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      if (hoverLeaveTimeout !== null) clearTimeout(hoverLeaveTimeout);
      window.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
      container.removeEventListener('click', handleClick);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-[380px] sm:h-[450px] lg:h-[490px] relative flex items-center justify-center cursor-pointer select-none"
    />
  );
};

export default ThreeHeroCanvas;


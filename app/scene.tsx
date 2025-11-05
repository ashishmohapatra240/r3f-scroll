"use client";

import React, { useRef, useLayoutEffect } from "react";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Nodes = {
  Cube: { geometry: THREE.BufferGeometry };
  Cube001: { geometry: THREE.BufferGeometry };
  Cube002: { geometry: THREE.BufferGeometry };
  Cylinder: { geometry: THREE.BufferGeometry };
};

type Mats = {
  Material: THREE.Material;
  "Material.001": THREE.Material;
  "Material.002": THREE.Material;
};

export function Model(
  props: { trigger?: string; pin?: boolean } & React.ComponentProps<"group">
) {
  const { nodes, materials } = useGLTF("/model.glb") as unknown as {
    nodes: Nodes;
    materials: Mats;
  };

  const groupRef = useRef<THREE.Group>(null);
  const cylinderRef = useRef<THREE.Mesh>(null);
  const cubeLRef = useRef<THREE.Mesh>(null);
  const cubeRRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (cylinderRef.current) {
      cylinderRef.current.rotation.y += 0.01;
    }
  });

  useLayoutEffect(() => {
    if (!groupRef.current || !cubeLRef.current || !cubeRRef.current) return;

    const push = 7.0;

    const start = {
      rotX: groupRef.current.rotation.x,
      leftX: cubeLRef.current.position.x,
      rightX: cubeRRef.current.position.x,
    };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: props.trigger || "#r3f-section",
          start: "top top",
          end: "+=200%",
          scrub: true,
          pin: props.pin ?? true,
        },
        defaults: { ease: "none" },
      });

      tl.to(
        groupRef.current!.rotation,
        { x: start.rotX + Math.PI / 2, duration: 1 },
        0
      );
      tl.to(
        cubeLRef.current!.position,
        { x: start.leftX - push, duration: 1 },
        0
      );
      tl.to(
        cubeRRef.current!.position,
        { x: start.rightX + push, duration: 1 },
        0
      );

      tl.to(
        groupRef.current!.rotation,
        { x: start.rotX + Math.PI + Math.PI / 2, duration: 1 },
        1
      );
      tl.to(cubeLRef.current!.position, { x: start.leftX, duration: 1 }, 1);
      tl.to(cubeRRef.current!.position, { x: start.rightX, duration: 1 }, 1);

      ScrollTrigger.refresh();
    });

    return () => ctx.revert();
  }, [props.trigger, props.pin]);

  return (
    <group ref={groupRef} {...props} dispose={null}>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Cube.geometry}
        material={materials.Material}
        scale={1.175}
      />
      <mesh
        ref={cubeRRef}
        castShadow
        receiveShadow
        geometry={nodes.Cube001.geometry}
        material={materials["Material.001"]}
        position={[1.321, -0.003, 0.015]}
        scale={[0.129, 1.175, 1.175]}
      />
      <mesh
        ref={cubeLRef}
        castShadow
        receiveShadow
        geometry={nodes.Cube002.geometry}
        material={materials["Material.001"]}
        position={[-1.332, -0.009, 0.015]}
        scale={[0.129, 1.175, 1.175]}
      />
      <mesh
        ref={cylinderRef}
        castShadow
        receiveShadow
        geometry={nodes.Cylinder.geometry}
        material={materials["Material.002"]}
        scale={[1, 1.474, 1]}
      />
    </group>
  );
}

useGLTF.preload("/model.glb");

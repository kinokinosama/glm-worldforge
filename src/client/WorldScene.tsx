import { Stars, Text } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import type { WorldPackage } from "../shared/world-schema";

interface GameStatus {
  collected: string[];
  gateUnlocked: boolean;
  completed: boolean;
  hazard: boolean;
  airborne: boolean;
  sprinting: boolean;
  message: string;
  playerPosition: { x: number; z: number };
}

const PLAYER_EYE_HEIGHT = 1.65;
const GRAVITY = 16;
const JUMP_VELOCITY = 6.3;
const UP = new THREE.Vector3(0, 1, 0);

function distance2d(a: { x: number; z: number }, b: { x: number; z: number }) {
  return Math.hypot(a.x - b.x, a.z - b.z);
}

function objectEmissive(kind: WorldPackage["objects"][number]["kind"], color: string, gateUnlocked: boolean) {
  if (kind === "portal") return gateUnlocked ? "#57ff92" : color;
  if (kind === "terminal" || kind === "altar" || kind === "pillar") return color;
  return "#05080d";
}

function WorldObject({ item, gateUnlocked }: { item: WorldPackage["objects"][number]; gateUnlocked: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const isGate = item.kind === "portal";
  const activeColor = isGate && gateUnlocked ? "#57ff92" : item.color;

  useFrame((state) => {
    if (!ref.current) return;
    if (item.kind === "altar" || item.kind === "portal") {
      ref.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.05;
    }
  });

  if (item.kind === "pillar") {
    return (
      <group ref={ref} position={[item.position.x, item.position.y, item.position.z]}>
        <mesh scale={[item.scale.x, item.scale.y, item.scale.z]}>
          <cylinderGeometry args={[0.5, 0.65, 1, 8]} />
          <meshStandardMaterial color={item.color} emissive={item.color} emissiveIntensity={0.45} roughness={0.42} />
        </mesh>
        <mesh position={[0, item.scale.y * 0.55, 0]} scale={[item.scale.x * 1.15, 0.08, item.scale.z * 1.15]}>
          <cylinderGeometry args={[0.55, 0.55, 1, 8]} />
          <meshStandardMaterial color="#f3d37a" emissive="#f3d37a" emissiveIntensity={1.2} />
        </mesh>
      </group>
    );
  }

  if (item.kind === "portal") {
    return (
      <group ref={ref} position={[item.position.x, item.position.y, item.position.z]}>
        <mesh scale={[item.scale.x, item.scale.y, item.scale.z]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color={activeColor} emissive={activeColor} emissiveIntensity={gateUnlocked ? 1.8 : 0.7} transparent opacity={gateUnlocked ? 0.22 : 0.58} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} scale={[2.5, 2.5, 0.08]}>
          <torusGeometry args={[1, 0.045, 12, 64]} />
          <meshStandardMaterial color={activeColor} emissive={activeColor} emissiveIntensity={2.3} />
        </mesh>
        <pointLight color={activeColor} intensity={gateUnlocked ? 8 : 4} distance={9} position={[0, 0.6, 0]} />
      </group>
    );
  }

  if (item.kind === "terminal") {
    return (
      <group ref={ref} position={[item.position.x, item.position.y, item.position.z]}>
        <mesh scale={[item.scale.x, item.scale.y, item.scale.z]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#151a26" emissive="#111a26" emissiveIntensity={0.45} roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.18, -0.34]} scale={[item.scale.x * 0.72, item.scale.y * 0.36, 0.04]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color={item.color} emissive={item.color} emissiveIntensity={1.9} />
        </mesh>
      </group>
    );
  }

  if (item.kind === "altar") {
    return (
      <group ref={ref} position={[item.position.x, item.position.y, item.position.z]}>
        <mesh scale={[item.scale.x, item.scale.y * 0.34, item.scale.z]}>
          <cylinderGeometry args={[0.56, 0.82, 1, 10]} />
          <meshStandardMaterial color="#2b2634" emissive="#17111f" emissiveIntensity={0.7} />
        </mesh>
        <mesh position={[0, item.scale.y * 0.32, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[item.scale.x * 0.75, item.scale.z * 0.75, 0.1]}>
          <torusGeometry args={[0.72, 0.055, 12, 72]} />
          <meshStandardMaterial color={item.color} emissive={item.color} emissiveIntensity={2.1} />
        </mesh>
      </group>
    );
  }

  return (
    <group ref={ref} position={[item.position.x, item.position.y, item.position.z]}>
      <mesh scale={[item.scale.x, item.scale.y, item.scale.z]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color={item.color}
          emissive={objectEmissive(item.kind, item.color, gateUnlocked)}
          emissiveIntensity={item.kind === "bridge" || item.kind === "platform" ? 0.16 : 0.55}
          metalness={0.18}
          roughness={0.52}
        />
      </mesh>
    </group>
  );
}

function Collectible({ item, collected }: { item: WorldPackage["collectibles"][number]; collected: boolean }) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 2.2;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 1.3) * 0.2;
    ref.current.position.y = item.position.y + Math.sin(state.clock.elapsedTime * 2.8) * 0.18;
  });

  if (collected) return null;

  return (
    <group>
      <mesh ref={ref} position={[item.position.x, item.position.y, item.position.z]}>
        <octahedronGeometry args={[0.72, 0]} />
        <meshStandardMaterial color="#ff4fd8" emissive="#ff4fd8" emissiveIntensity={2.4} metalness={0.2} roughness={0.2} />
      </mesh>
      <mesh position={[item.position.x, 0.08, item.position.z]} rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.05, 0.035, 8, 48]} />
        <meshStandardMaterial color="#ff4fd8" emissive="#ff4fd8" emissiveIntensity={1.6} transparent opacity={0.78} />
      </mesh>
      <pointLight position={[item.position.x, item.position.y + 0.7, item.position.z]} color="#ff4fd8" intensity={5} distance={7} />
      <Text position={[item.position.x, item.position.y + 1.25, item.position.z]} fontSize={0.42} color="#ffd7f7" anchorX="center">
        {item.label}
      </Text>
    </group>
  );
}

function Enemy({ enemy, curve, hazard }: { enemy: WorldPackage["enemies"][number]; curve: THREE.CatmullRomCurve3; hazard: boolean }) {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    const t = (Math.sin(state.clock.elapsedTime * 0.62) + 1) / 2;
    const position = curve.getPoint(t);
    group.current.position.copy(position);
    group.current.rotation.y = state.clock.elapsedTime * 2.6;
  });

  return (
    <group ref={group} position={[enemy.position.x, enemy.position.y, enemy.position.z]}>
      <mesh>
        <dodecahedronGeometry args={[0.82, 0]} />
        <meshStandardMaterial color={hazard ? "#ffffff" : "#ff5a5f"} emissive="#ff5a5f" emissiveIntensity={hazard ? 3.2 : 1.65} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.18, 0.025, 8, 40]} />
        <meshStandardMaterial color="#ff5a5f" emissive="#ff5a5f" emissiveIntensity={1.5} transparent opacity={0.68} />
      </mesh>
      <pointLight color="#ff5a5f" intensity={5} distance={6} />
      <Text position={[0, 1.25, 0]} fontSize={0.38} color="#ffd5d5" anchorX="center">
        {enemy.label}
      </Text>
    </group>
  );
}

function Zone({ zone }: { zone: WorldPackage["zones"][number] }) {
  return (
    <group>
      <mesh position={[zone.center.x, -0.3, zone.center.z]} scale={[zone.size.x, 0.04, zone.size.z]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#162030" emissive="#0b1724" emissiveIntensity={0.4} transparent opacity={0.64} />
      </mesh>
      <mesh position={[zone.center.x, -0.24, zone.center.z - zone.size.z / 2]} scale={[zone.size.x, 0.05, 0.08]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#16f2d1" emissive="#16f2d1" emissiveIntensity={1.25} />
      </mesh>
      <Text position={[zone.center.x, 0.08, zone.center.z - zone.size.z / 2 - 0.65]} rotation={[-Math.PI / 2, 0, 0]} fontSize={0.48} color="#dce8ff" anchorX="center">
        {zone.name}
      </Text>
    </group>
  );
}

function Goal({ world, completed }: { world: WorldPackage; completed: boolean }) {
  const ring = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ring.current) return;
    ring.current.rotation.z = state.clock.elapsedTime * 0.8;
  });

  return (
    <group position={[world.goal.position.x, world.goal.position.y, world.goal.position.z]}>
      <mesh>
        <cylinderGeometry args={[0.95, 1.25, 0.35, 8]} />
        <meshStandardMaterial color={completed ? "#57ff92" : "#ffcc66"} emissive={completed ? "#57ff92" : "#ffcc66"} emissiveIntensity={1.55} />
      </mesh>
      <mesh ref={ring} position={[0, 0.8, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.2, 0.055, 10, 72]} />
        <meshStandardMaterial color={completed ? "#57ff92" : "#ffcc66"} emissive={completed ? "#57ff92" : "#ffcc66"} emissiveIntensity={2.2} />
      </mesh>
      <pointLight color={completed ? "#57ff92" : "#ffcc66"} intensity={11} distance={10} position={[0, 2.5, 0]} />
      <Text position={[0, 1.45, 0]} fontSize={0.46} color="#fff4c8" anchorX="center">
        {completed ? "WORLD DELIVERED" : world.goal.label}
      </Text>
    </group>
  );
}

function SceneParticles({ world }: { world: WorldPackage }) {
  const particles = useMemo(
    () =>
      Array.from({ length: 70 }, (_, index) => {
        const x = Math.sin(index * 13.13) * (world.layout.gridSize.width * 0.48);
        const z = Math.cos(index * 8.41) * (world.layout.gridSize.depth * 0.48);
        const y = 1.8 + ((index * 17) % 47) / 10;
        const color = index % 5 === 0 ? "#ff4fd8" : index % 3 === 0 ? "#ffcc66" : "#16f2d1";
        return { id: index, x, y, z, color, scale: 0.035 + (index % 4) * 0.012 };
      }),
    [world.layout.gridSize.depth, world.layout.gridSize.width]
  );

  return (
    <group>
      {particles.map((particle) => (
        <mesh key={particle.id} position={[particle.x, particle.y, particle.z]} scale={particle.scale}>
          <sphereGeometry args={[1, 8, 8]} />
          <meshBasicMaterial color={particle.color} transparent opacity={0.72} />
        </mesh>
      ))}
    </group>
  );
}

function FirstPersonController({
  world,
  enemyCurves,
  onStatus,
  onLockedChange
}: {
  world: WorldPackage;
  enemyCurves: THREE.CatmullRomCurve3[];
  onStatus: (status: GameStatus) => void;
  onLockedChange: (locked: boolean) => void;
}) {
  const { camera, gl } = useThree();
  const keys = useRef(new Set<string>());
  const collected = useRef(new Set<string>());
  const completed = useRef(false);
  const hazard = useRef(false);
  const airborne = useRef(false);
  const sprinting = useRef(false);
  const message = useRef("Collect NFT Shard Alpha, unlock the gate, reach the altar.");
  const playerPosition = useRef(new THREE.Vector3(world.spawn.position.x, PLAYER_EYE_HEIGHT, world.spawn.position.z));
  const verticalVelocity = useRef(0);
  const bobTime = useRef(0);
  const yaw = useRef(Math.PI / 2);
  const pitch = useRef(-0.22);
  const lastSafePosition = useRef(playerPosition.current.clone());

  const publishStatus = useCallback(() => {
    onStatus({
      collected: Array.from(collected.current),
      gateUnlocked: world.gameplay.requiredCollectibles.every((id) => collected.current.has(id)),
      completed: completed.current,
      hazard: hazard.current,
      airborne: airborne.current,
      sprinting: sprinting.current,
      message: message.current,
      playerPosition: { x: playerPosition.current.x, z: playerPosition.current.z }
    });
  }, [onStatus, world.gameplay.requiredCollectibles]);

  useEffect(() => {
    playerPosition.current.set(world.spawn.position.x, PLAYER_EYE_HEIGHT, world.spawn.position.z);
    lastSafePosition.current.copy(playerPosition.current);
    collected.current.clear();
    completed.current = false;
    hazard.current = false;
    airborne.current = false;
    sprinting.current = false;
    message.current = "Collect NFT Shard Alpha, unlock the gate, reach the altar.";
    verticalVelocity.current = 0;
    bobTime.current = 0;
    yaw.current = Math.PI / 2;
    pitch.current = -0.22;
    publishStatus();
  }, [publishStatus, world]);

  useEffect(() => {
    const canvas = gl.domElement;
    canvas.tabIndex = 0;
    const lock = () => canvas.requestPointerLock?.();
    const lockChange = () => onLockedChange(document.pointerLockElement === canvas);
    const mouseMove = (event: MouseEvent) => {
      if (document.pointerLockElement !== canvas) return;
      yaw.current += event.movementX * 0.0022;
      pitch.current = THREE.MathUtils.clamp(pitch.current - event.movementY * 0.0022, -1.05, 1.05);
    };
    const down = (event: KeyboardEvent) => {
      keys.current.add(event.key.toLowerCase());
      keys.current.add(event.code.toLowerCase());
      if (event.code === "Space") event.preventDefault();
    };
    const up = (event: KeyboardEvent) => {
      keys.current.delete(event.key.toLowerCase());
      keys.current.delete(event.code.toLowerCase());
    };

    canvas.addEventListener("click", lock);
    document.addEventListener("pointerlockchange", lockChange);
    document.addEventListener("mousemove", mouseMove);
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      canvas.removeEventListener("click", lock);
      document.removeEventListener("pointerlockchange", lockChange);
      document.removeEventListener("mousemove", mouseMove);
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, [gl.domElement, onLockedChange]);

  useFrame((state, delta) => {
    const clampedDelta = Math.min(delta, 0.05);
    const forward = new THREE.Vector3(Math.sin(yaw.current), 0, -Math.cos(yaw.current)).normalize();
    const right = new THREE.Vector3().crossVectors(forward, UP).normalize();
    const movement = new THREE.Vector3();

    if (keys.current.has("w") || keys.current.has("arrowup")) movement.add(forward);
    if (keys.current.has("s") || keys.current.has("arrowdown")) movement.sub(forward);
    if (keys.current.has("d") || keys.current.has("arrowright")) movement.add(right);
    if (keys.current.has("a") || keys.current.has("arrowleft")) movement.sub(right);

    const wantsJump = keys.current.has(" ") || keys.current.has("space");
    const wantsSprint = keys.current.has("shift") || keys.current.has("shiftleft") || keys.current.has("shiftright");
    sprinting.current = wantsSprint && movement.lengthSq() > 0;

    if (wantsJump && !airborne.current) {
      verticalVelocity.current = JUMP_VELOCITY;
      airborne.current = true;
      message.current = "Jumping over fractured data stone.";
    }

    if (movement.lengthSq() > 0) {
      lastSafePosition.current.copy(playerPosition.current);
      const speed = world.gameplay.player.speed * (sprinting.current ? 1.45 : 1);
      movement.normalize().multiplyScalar(speed * clampedDelta);
      playerPosition.current.add(movement);
      playerPosition.current.x = THREE.MathUtils.clamp(playerPosition.current.x, -world.layout.gridSize.width / 2, world.layout.gridSize.width / 2);
      playerPosition.current.z = THREE.MathUtils.clamp(playerPosition.current.z, -world.layout.gridSize.depth / 2, world.layout.gridSize.depth / 2);
      bobTime.current += clampedDelta * (sprinting.current ? 13 : 9);
    }

    verticalVelocity.current -= GRAVITY * clampedDelta;
    playerPosition.current.y += verticalVelocity.current * clampedDelta;
    if (playerPosition.current.y <= PLAYER_EYE_HEIGHT) {
      playerPosition.current.y = PLAYER_EYE_HEIGHT;
      verticalVelocity.current = 0;
      airborne.current = false;
    } else {
      airborne.current = true;
    }

    const player2d = { x: playerPosition.current.x, z: playerPosition.current.z };

    for (const item of world.collectibles) {
      if (!collected.current.has(item.id) && distance2d(player2d, item.position) <= world.gameplay.player.pickupRadius) {
        collected.current.add(item.id);
        message.current = `${item.label} collected. Gate signal updated.`;
      }
    }

    const gateUnlocked = world.gameplay.requiredCollectibles.every((id) => collected.current.has(id));
    const gateBlocked = world.gates.some((gate) => !gateUnlocked && distance2d(player2d, gate.position) <= 2.05);
    if (gateBlocked) {
      playerPosition.current.copy(lastSafePosition.current);
      message.current = "Energy gate locked. Collect NFT Shard Alpha first.";
    } else if (gateUnlocked && !completed.current) {
      message.current = "Energy gate unlocked. Push to the registry altar.";
    }

    const enemyHazard = world.enemies.some((_, index) => {
      const enemyPosition = enemyCurves[index].getPoint((Math.sin(state.clock.elapsedTime * 0.62) + 1) / 2);
      return distance2d(player2d, { x: enemyPosition.x, z: enemyPosition.z }) <= world.gameplay.player.hazardRadius;
    });
    hazard.current = enemyHazard;

    if (enemyHazard) {
      playerPosition.current.set(world.spawn.position.x, PLAYER_EYE_HEIGHT, world.spawn.position.z);
      lastSafePosition.current.copy(playerPosition.current);
      verticalVelocity.current = 0;
      airborne.current = false;
      message.current = "Sentinel collision. Route reset to spawn.";
    }

    if (gateUnlocked && distance2d(player2d, world.goal.position) <= world.gameplay.player.goalRadius) {
      completed.current = true;
      message.current = "World package delivered and registry proof prepared.";
    }

    const lookTarget = new THREE.Vector3(
      playerPosition.current.x + Math.sin(yaw.current) * Math.cos(pitch.current),
      playerPosition.current.y + Math.sin(pitch.current),
      playerPosition.current.z - Math.cos(yaw.current) * Math.cos(pitch.current)
    );
    const bob = movement.lengthSq() > 0 && !airborne.current ? Math.sin(bobTime.current) * (sprinting.current ? 0.055 : 0.035) : 0;
    camera.position.set(playerPosition.current.x, playerPosition.current.y + bob, playerPosition.current.z);
    camera.lookAt(lookTarget);

    publishStatus();
  });

  return null;
}

export function WorldScene({
  world,
  onGameStatus
}: {
  world?: WorldPackage;
  onGameStatus?: (status: GameStatus) => void;
}) {
  const [status, setStatus] = useState<GameStatus>({
    collected: [],
    gateUnlocked: false,
    completed: false,
    hazard: false,
    airborne: false,
    sprinting: false,
    message: "Run replay to enter the world.",
    playerPosition: { x: 0, z: 0 }
  });
  const [locked, setLocked] = useState(false);

  const enemyCurves = useMemo(
    () =>
      world?.enemies.map((enemy) => new THREE.CatmullRomCurve3(enemy.patrol.map((point) => new THREE.Vector3(point.x, point.y, point.z)))) ?? [],
    [world]
  );

  const handleStatus = useCallback(
    (next: GameStatus) => {
      setStatus(next);
      onGameStatus?.(next);
    },
    [onGameStatus]
  );

  return (
    <div className={`playable-scene ${status.hazard ? "danger" : ""} ${status.completed ? "complete" : ""}`}>
      {world && (
        <>
          <div className="game-hud">
            <span>First-person World</span>
            <span>
              Shards {status.collected.length}/{world.collectibles.length}
            </span>
            <span>{status.gateUnlocked ? "Gate unlocked" : "Gate locked"}</span>
            <span>{status.sprinting ? "Sprint" : status.airborne ? "Airborne" : "Grounded"}</span>
            <span>{status.completed ? "Delivered" : status.hazard ? "Reset" : "Live"}</span>
          </div>
          <div className="objective-card">
            <strong>{status.completed ? "Delivery complete" : "Current objective"}</strong>
            <span>{status.message}</span>
          </div>
          <div className="crosshair" aria-hidden="true" />
          {!locked && (
            <div className="fp-overlay">
              <strong>Click the world to enter first-person mode</strong>
              <span>Mouse look, WASD move, Space jump, Shift sprint. Collect the shard, unlock the gate, reach the altar.</span>
            </div>
          )}
        </>
      )}
      <Canvas camera={{ position: [18, 18, 22], fov: 70 }} dpr={[1, 1.8]}>
        <color attach="background" args={["#04070d"]} />
        <fog attach="fog" args={["#06101a", 20, 64]} />
        <ambientLight intensity={0.82} />
        <hemisphereLight args={["#c6fbff", "#100713", 1.05]} />
        <directionalLight position={[8, 14, 8]} intensity={2.2} color="#e8f6ff" />
        <pointLight position={[-16, 4, 10]} color="#16f2d1" intensity={28} distance={16} />
        <pointLight position={[-9, 3.5, 5]} color="#ffcc66" intensity={18} distance={13} />
        <pointLight position={[12, 4, -8]} color="#ff4fd8" intensity={10} distance={16} />
        <Stars radius={90} depth={40} count={2200} factor={4} saturation={0.2} fade />
        <gridHelper args={[48, 24, "#16f2d1", "#1b3140"]} position={[0, -0.33, 0]} />
        {world ? (
          <>
            <SceneParticles world={world} />
            {world.zones.map((zone) => (
              <Zone key={zone.id} zone={zone} />
            ))}
            {world.objects.map((item) => (
              <WorldObject key={item.id} item={item} gateUnlocked={status.gateUnlocked} />
            ))}
            {world.collectibles.map((item) => (
              <Collectible key={item.id} item={item} collected={status.collected.includes(item.id)} />
            ))}
            {world.enemies.map((enemy, index) => (
              <Enemy key={enemy.id} enemy={enemy} curve={enemyCurves[index]} hazard={status.hazard} />
            ))}
            <Goal world={world} completed={status.completed} />
            <FirstPersonController world={world} enemyCurves={enemyCurves} onStatus={handleStatus} onLockedChange={setLocked} />
          </>
        ) : (
          <Text position={[0, 2, 0]} fontSize={1.1} color="#dce8ff" anchorX="center">
            Awaiting Replay Showcase
          </Text>
        )}
      </Canvas>
    </div>
  );
}

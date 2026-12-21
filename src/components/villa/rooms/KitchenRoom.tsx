"use client";

import React from "react";
import * as THREE from "three";
import {
  ACSlotGrille,
  AloeVeraPlant,
  CurtainsAndSheers,
  MoneyPlant,
  SnakePlant,
  Switchboard,
  WovenFloorMat,
} from "./ArchitecturalDetails";

export interface RoomMaterialProps {
  boucleMat: THREE.Material;
  walnutMat: THREE.Material;
  oakMat: THREE.Material;
  marbleMat: THREE.Material;
  travMat: THREE.Material;
  champagneMat: THREE.Material;
  charcoalMat: THREE.Material;
  plasterMat: THREE.Material;
  smokedGlassMat: THREE.Material;
  activeCounterMat: THREE.Material;
  activeCabinetMat: THREE.Material;
  tileMat: THREE.Material;
  bathTileMat: THREE.Material;
  linenMat: THREE.Material;
  saddleLeatherMat: THREE.Material;
  ledGlow: number;
  isNight: boolean;
  onToggleLights?: () => void;
}

export function KitchenAndDiningSuite({
  mats,
  onSelectKitchen,
}: {
  mats: RoomMaterialProps;
  onSelectKitchen: (e: { stopPropagation: () => void }) => void;
}) {
  const {
    boucleMat,
    walnutMat,
    marbleMat,
    travMat,
    champagneMat,
    charcoalMat,
    plasterMat,
    smokedGlassMat,
    activeCounterMat,
    activeCabinetMat,
    ledGlow,
    isNight,
    onToggleLights,
  } = mats;

  return (
    <group>
      {/* ================= 01. LEFT OF ENTRANCE: COMPLETE LUXURY MODULAR KITCHEN (X: -11.6..-3.4, Z: -2.0..4.5) ================= */}
      <group onClick={onSelectKitchen}>
        {/* A. CENTRAL WATERFALL KITCHEN ISLAND (X = -7.0, Z = 1.3, oriented along Z) */}
        <group position={[-7.0, 0.18, 1.3]}>
          {/* Mitred Stone Waterfall Slab & Side Drops */}
          <mesh position={[0, 0.9, 0]} castShadow receiveShadow material={activeCounterMat}>
            <boxGeometry args={[1.22, 0.08, 3.65]} />
          </mesh>
          <mesh position={[0, 0.46, -1.785]} castShadow material={activeCounterMat}>
            <boxGeometry args={[1.22, 0.9, 0.08]} />
          </mesh>
          <mesh position={[0, 0.46, 1.785]} castShadow material={activeCounterMat}>
            <boxGeometry args={[1.22, 0.9, 0.08]} />
          </mesh>
          {/* Island Base Cupboards & Drawers */}
          <mesh position={[0, 0.44, 0]} castShadow material={activeCabinetMat}>
            <boxGeometry args={[1.04, 0.84, 3.46]} />
          </mesh>
          {[-1.0, 0, 1.0].map((z) => (
            <mesh key={z} position={[-0.53, 0.72, z]} material={champagneMat}>
              <boxGeometry args={[0.02, 0.02, 0.78]} />
            </mesh>
          ))}

          {/* Flush Induction Cooktop + Stock Pot, Saucepan & Skillet */}
          <mesh position={[0, 0.945, -0.65]}>
            <boxGeometry args={[0.58, 0.016, 0.94]} />
            <meshStandardMaterial color="#111111" roughness={0.1} metalness={0.55} />
          </mesh>
          {/* Lidded Stock Pot */}
          <group position={[0.06, 1.04, -0.88]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.14, 0.13, 0.16, 16]} />
              <meshStandardMaterial color="#C8C4BC" roughness={0.22} metalness={0.88} />
            </mesh>
            <mesh position={[0, 0.09, 0]} material={champagneMat}>
              <cylinderGeometry args={[0.02, 0.02, 0.04, 8]} />
            </mesh>
          </group>
          {/* Copper-Trim Frying Pan */}
          <group position={[-0.08, 0.97, -0.42]}>
            <mesh castShadow material={charcoalMat}>
              <cylinderGeometry args={[0.15, 0.13, 0.045, 16]} />
            </mesh>
            <mesh position={[0, 0.02, 0.24]} material={champagneMat}>
              <boxGeometry args={[0.03, 0.02, 0.22]} />
            </mesh>
          </group>

          {/* Suspended Matte Charcoal & Brass Island Chimney / Extractor Hood */}
          <group position={[0, 2.55, -0.65]}>
            <mesh position={[0, 0.45, 0]} material={charcoalMat}>
              <boxGeometry args={[0.36, 0.95, 0.36]} />
            </mesh>
            <mesh castShadow material={charcoalMat}>
              <boxGeometry args={[0.74, 0.14, 1.15]} />
            </mesh>
            <mesh position={[0, -0.075, 0]} material={champagneMat}>
              <boxGeometry args={[0.7, 0.02, 1.12]} />
            </mesh>
          </group>

          {/* Island Prep Tools: Chopping Board, Rolling Pin, Chef Utensils, Oil Bottles & Fruit Basket */}
          <mesh position={[-0.05, 0.955, 0.32]} material={walnutMat}>
            <boxGeometry args={[0.34, 0.028, 0.46]} />
          </mesh>
          <mesh position={[-0.05, 0.99, 0.32]} rotation={[Math.PI / 2, 0, 0.3]} material={walnutMat}>
            <cylinderGeometry args={[0.026, 0.026, 0.34, 10]} />
          </mesh>
          {/* Knife Block + Chef Knives */}
          <group position={[-0.28, 1.04, 0.72]}>
            <mesh castShadow material={walnutMat}>
              <boxGeometry args={[0.16, 0.2, 0.16]} />
            </mesh>
            {[-0.04, 0.04].map((x) => (
              <mesh key={x} position={[x, 0.13, 0]} material={champagneMat}>
                <boxGeometry args={[0.02, 0.08, 0.01]} />
              </mesh>
            ))}
          </group>
          {/* Ceramic Utensil Crock + Standing Wooden Spoons, Ladle & Silicone Whisk */}
          <group position={[-0.25, 0.99, -0.02]}>
            <mesh castShadow material={travMat}>
              <cylinderGeometry args={[0.075, 0.068, 0.16, 14]} />
            </mesh>
            {[-0.03, 0, 0.03].map((ux, uIdx) => (
              <mesh key={ux} position={[ux, 0.12, uIdx === 1 ? 0.02 : -0.01]} rotation={[0.12 * (uIdx - 1), 0, 0.08 * (uIdx - 1)]} material={uIdx === 1 ? champagneMat : walnutMat}>
                <cylinderGeometry args={[0.012, 0.008, 0.22, 8]} />
              </mesh>
            ))}
          </group>
          {/* Stacked Ceramic Serving Bowls + Ceramic Teapot & Cups Tray */}
          <group position={[0.26, 0.98, 0.68]}>
            {[0, 0.045, 0.09].map((by, bi) => (
              <mesh key={bi} position={[0, by, 0]} castShadow>
                <cylinderGeometry args={[0.12 - bi * 0.02, 0.08 - bi * 0.015, 0.055, 16]} />
                <meshStandardMaterial color="#FAF8F4" roughness={0.22} />
              </mesh>
            ))}
          </group>
          <group position={[0.22, 0.96, 0.16]}>
            <mesh material={marbleMat}>
              <boxGeometry args={[0.32, 0.02, 0.44]} />
            </mesh>
            <mesh position={[0, 0.08, -0.08]} castShadow>
              <cylinderGeometry args={[0.075, 0.085, 0.12, 16]} />
              <meshStandardMaterial color="#EDE5D8" roughness={0.2} />
            </mesh>
            <mesh position={[0, 0.15, -0.08]} material={champagneMat}>
              <sphereGeometry args={[0.022, 10, 10]} />
            </mesh>
            {[0.08, 0.17].map((cz) => (
              <group key={cz} position={[0.04, 0.05, cz]}>
                <mesh>
                  <cylinderGeometry args={[0.036, 0.026, 0.06, 12]} />
                  <meshStandardMaterial color="#FAF8F4" roughness={0.18} />
                </mesh>
                <mesh position={[0, -0.032, 0]}>
                  <cylinderGeometry args={[0.056, 0.045, 0.01, 12]} />
                  <meshStandardMaterial color="#EDE5D8" roughness={0.2} />
                </mesh>
              </group>
            ))}
          </group>
          {/* Oil & Vinegar Dispensers + Mixing Bowl */}
          {[0.96, 1.07].map((z) => (
            <mesh key={z} position={[-0.28, 1.05, z]} material={champagneMat}>
              <cylinderGeometry args={[0.032, 0.035, 0.2, 10]} />
            </mesh>
          ))}
          {/* Fruit Basket */}
          <group position={[0.1, 1.0, 1.15]}>
            <mesh castShadow material={travMat}>
              <cylinderGeometry args={[0.19, 0.11, 0.09, 16]} />
            </mesh>
            {[
              [0, 0.06, 0, "#C96A3B"],
              [0.06, 0.05, 0.04, "#7B9E4B"],
              [-0.06, 0.05, -0.03, "#D9A441"],
            ].map(([fx, fy, fz, col], idx) => (
              <mesh key={idx} position={[fx as number, fy as number, fz as number]}>
                <sphereGeometry args={[0.048, 10, 10]} />
                <meshStandardMaterial color={col as string} roughness={0.6} />
              </mesh>
            ))}
          </group>

          {/* Linear Island Pendant */}
          <mesh position={[0, 2.48, 0.85]} material={champagneMat}>
            <boxGeometry args={[0.06, 0.045, 1.5]} />
          </mesh>

          {/* 4 Walnut & Brass Breakfast Barstools (East Foyer-Facing Side) */}
          {[-1.18, -0.39, 0.39, 1.18].map((z) => (
            <group key={z} position={[0.88, 0, z]}>
              <mesh position={[0, 0.66, 0]} castShadow material={walnutMat}>
                <boxGeometry args={[0.34, 0.06, 0.4]} />
              </mesh>
              <mesh position={[0.14, 0.82, 0]} castShadow material={walnutMat}>
                <boxGeometry args={[0.05, 0.26, 0.4]} />
              </mesh>
              <mesh position={[0, 0.32, 0]} castShadow material={charcoalMat}>
                <cylinderGeometry args={[0.03, 0.14, 0.64, 10]} />
              </mesh>
              <mesh position={[-0.1, 0.22, 0]} material={champagneMat}>
                <boxGeometry args={[0.02, 0.02, 0.26]} />
              </mesh>
            </group>
          ))}
        </group>

        {/* B. NORTH RETURN COUNTERTOP: DOUBLE SINK, DISHWASHER, UTENSIL RAIL, APPLIANCES & WALL CUPBOARDS (Z = -1.55) */}
        <group position={[-7.3, 0.18, -1.55]}>
          <mesh position={[0, 0.45, 0]} castShadow receiveShadow material={activeCabinetMat}>
            <boxGeometry args={[6.1, 0.88, 0.76]} />
          </mesh>
          {/* Base Cupboard Drawers & Dishwasher Pulls */}
          {[-2.3, -1.1, 0.1, 1.3, 2.4].map((x) => (
            <mesh key={x} position={[x, 0.74, 0.39]} material={champagneMat}>
              <boxGeometry args={[0.68, 0.025, 0.02]} />
            </mesh>
          ))}
          {/* Stone Worktop & Backsplash */}
          <mesh position={[0, 0.92, 0]} castShadow receiveShadow material={activeCounterMat}>
            <boxGeometry args={[6.14, 0.07, 0.8]} />
          </mesh>
          <mesh position={[0, 1.34, -0.36]} material={activeCounterMat}>
            <boxGeometry args={[6.1, 0.78, 0.04]} />
          </mesh>

          {/* Double-Bowl Sink, Pull-Down Spray Faucet, Purifier Tap & Soap Dispenser */}
          <mesh position={[-0.35, 0.94, 0.02]}>
            <boxGeometry args={[0.92, 0.04, 0.48]} />
            <meshStandardMaterial color="#1A1B1C" roughness={0.22} metalness={0.8} />
          </mesh>
          <mesh position={[-0.35, 1.18, -0.22]} material={champagneMat}>
            <cylinderGeometry args={[0.02, 0.025, 0.44, 10]} />
          </mesh>
          <mesh position={[-0.35, 1.38, -0.06]} material={champagneMat}>
            <boxGeometry args={[0.03, 0.03, 0.32]} />
          </mesh>
          <mesh position={[-0.64, 1.07, -0.22]} material={champagneMat}>
            <cylinderGeometry args={[0.012, 0.014, 0.22, 8]} />
          </mesh>
          <mesh position={[-0.06, 1.03, -0.22]} material={champagneMat}>
            <cylinderGeometry args={[0.024, 0.028, 0.14, 10]} />
          </mesh>

          {/* Hanging Utensil Rail on Backsplash (Ladles, Spatulas, Whisk & Hanging Pans) */}
          <mesh position={[1.45, 1.46, -0.32]} rotation={[0, 0, Math.PI / 2]} material={champagneMat}>
            <cylinderGeometry args={[0.012, 0.012, 1.85, 8]} />
          </mesh>
          {[0.72, 0.95, 1.18, 1.42, 1.66, 1.92].map((ux, idx) => (
            <group key={ux} position={[ux, 1.31, -0.31]}>
              <mesh material={champagneMat}>
                <cylinderGeometry args={[0.008, 0.008, 0.24, 6]} />
              </mesh>
              <mesh position={[0, -0.14, 0]} material={idx > 3 ? charcoalMat : champagneMat}>
                {idx > 3 ? (
                  <cylinderGeometry args={[0.08, 0.07, 0.02, 12]} />
                ) : (
                  <boxGeometry args={[0.045, 0.07, 0.012]} />
                )}
              </mesh>
            </group>
          ))}

          {/* Dish Rack & Stacked Plates + Cups */}
          <group position={[-1.45, 1.01, 0]}>
            <mesh material={charcoalMat}>
              <boxGeometry args={[0.52, 0.08, 0.42]} />
            </mesh>
            {[-0.12, 0, 0.12].map((x) => (
              <mesh key={x} position={[x, 0.08, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.11, 0.11, 0.018, 12]} />
                <meshStandardMaterial color="#FAF8F4" roughness={0.2} />
              </mesh>
            ))}
          </group>

          {/* Espresso Coffee Machine, Toaster, Kettle, Mixer Grinder & Spice Jars */}
          <group position={[0.72, 1.1, -0.04]}>
            <mesh castShadow material={charcoalMat}>
              <boxGeometry args={[0.34, 0.34, 0.32]} />
            </mesh>
            <mesh position={[0, 0.08, 0.16]} material={champagneMat}>
              <boxGeometry args={[0.24, 0.14, 0.04]} />
            </mesh>
          </group>
          <mesh position={[1.28, 1.08, -0.06]} castShadow material={champagneMat}>
            <cylinderGeometry args={[0.09, 0.11, 0.24, 14]} />
          </mesh>
          <mesh position={[1.72, 1.05, -0.06]} castShadow material={charcoalMat}>
            <boxGeometry args={[0.28, 0.18, 0.22]} />
          </mesh>
          {/* Mixer / Food Processor */}
          <mesh position={[2.22, 1.12, -0.04]} castShadow material={charcoalMat}>
            <cylinderGeometry args={[0.08, 0.11, 0.34, 12]} />
          </mesh>
          {/* Countertop Spice Jar Trio */}
          {[2.55, 2.68, 2.81].map((sx) => (
            <mesh key={sx} position={[sx, 1.02, -0.14]} material={travMat}>
              <cylinderGeometry args={[0.038, 0.038, 0.13, 10]} />
            </mesh>
          ))}

          {/* Upper Fluted Smoked-Glass Wall Cupboards + Under-Cabinet LED Strip */}
          <mesh position={[0, 2.35, -0.14]} castShadow material={walnutMat}>
            <boxGeometry args={[6.05, 1.05, 0.44]} />
          </mesh>
          {[-2.2, -0.75, 0.75, 2.2].map((x) => (
            <mesh key={x} position={[x, 2.35, 0.09]} material={smokedGlassMat}>
              <boxGeometry args={[1.38, 0.92, 0.03]} />
            </mesh>
          ))}
          <mesh position={[0, 1.81, 0.02]}>
            <boxGeometry args={[5.9, 0.025, 0.04]} />
            <meshStandardMaterial color="#FFE2B3" emissive="#FFB95E" emissiveIntensity={ledGlow} />
          </mesh>

          {/* Kitchen Wall Switchboard (East end, away from sink) */}
          <Switchboard
            position={[3.2, 1.38, -0.32]}
            onToggleLights={onToggleLights}
            plateMat={plasterMat}
            accentMat={champagneMat}
          />
          {/* Sunlit Aloe Vera & Flour Canister Set on Countertop */}
          <AloeVeraPlant position={[-2.25, 0.955, 0.06]} scale={0.68} potMat={travMat} />
          <MoneyPlant position={[2.45, 2.88, -0.08]} scale={0.78} potMat={plasterMat} />
        </group>

        {/* Woven Anti-Fatigue Kitchen Floor Mat between Sink Counter & Island */}
        <WovenFloorMat
          position={[-8.35, 0.185, -0.65]}
          size={[1.85, 0.75]}
          baseColor="#C6B49B"
          borderColor="#252522"
        />

        {/* C. WEST TALL PANTRY, DOUBLE-DOOR REFRIGERATOR & BUILT-IN OVEN TOWER (X = -10.82) */}
        <group position={[-10.82, 0.18, 1.1]}>
          {/* Built-in Double-Door Refrigerator & Freezer (South Tall Bay, Z = +1.7) */}
          <group position={[0, 1.12, 1.7]}>
            <mesh castShadow>
              <boxGeometry args={[0.1, 2.2, 1.12]} />
              <meshStandardMaterial color="#1E1D1B" roughness={0.28} metalness={0.78} />
            </mesh>
            {[-0.25, 0.25].map((z) => (
              <mesh key={z} position={[0.07, 0.05, z]} material={champagneMat}>
                <boxGeometry args={[0.03, 1.15, 0.028]} />
              </mesh>
            ))}
            <mesh position={[0.06, 0.25, -0.28]}>
              <boxGeometry args={[0.02, 0.34, 0.24]} />
              <meshStandardMaterial color="#0E0E0D" roughness={0.2} />
            </mesh>
          </group>

          {/* Built-in Oven + Built-in Microwave inside Walnut Niche (Z = -0.2) */}
          {[-0.65, 0.45].map((z, idx) => (
            <group key={z} position={[0.06, 1.48, z]}>
              <mesh>
                <boxGeometry args={[0.08, idx === 0 ? 0.64 : 0.46, 0.74]} />
                <meshStandardMaterial color="#111111" roughness={0.12} metalness={0.68} />
              </mesh>
              <mesh position={[0.05, 0.22, 0]} material={champagneMat}>
                <boxGeometry args={[0.025, 0.025, 0.6]} />
              </mesh>
            </group>
          ))}

          {/* Water Purifier & Tall Pantry Pulls */}
          <mesh position={[0.12, 1.02, -0.1]} material={charcoalMat}>
            <boxGeometry args={[0.24, 0.36, 0.32]} />
          </mesh>
          {[-1.9, -1.25, 0.95].map((z) => (
            <mesh key={z} position={[0.04, 1.55, z]} material={champagneMat}>
              <boxGeometry args={[0.03, 1.35, 0.028]} />
            </mesh>
          ))}
        </group>

        {/* Kitchen Curtains (Front Window), AC Slot Diffuser & Herb Planter */}
        <CurtainsAndSheers
          position={[-7.5, 1.85, 4.65]}
          width={7.4}
          height={3.2}
          drapeMat={boucleMat}
          trackMat={charcoalMat}
        />
        <ACSlotGrille position={[-7.2, 3.55, 2.8]} length={2.0} />
        <SnakePlant position={[-4.1, 0.18, 3.7]} scale={0.95} potMat={travMat} />
      </group>

      {/* ================= 02. REAR-RIGHT: FORMAL DINING SUITE (X = 7.4, Z = -5.4) ================= */}
      <group position={[7.4, 0.18, -5.4]}>
        <WovenFloorMat
          position={[0, 0.005, 0]}
          size={[4.5, 3.1]}
          baseColor="#DED4C4"
          borderColor="#49382D"
        />
        <mesh position={[0, 0.74, 0]} castShadow receiveShadow material={marbleMat}>
          <boxGeometry args={[3.2, 0.08, 1.18]} />
        </mesh>
        {[-0.95, 0.95].map((x) => (
          <mesh key={x} position={[x, 0.36, 0]} castShadow material={travMat}>
            <boxGeometry args={[0.32, 0.72, 0.76]} />
          </mesh>
        ))}

        {/* Table Runner, Centerpiece Vase & 6 Complete Place Settings */}
        <mesh position={[0, 0.785, 0]}>
          <boxGeometry args={[2.5, 0.01, 0.34]} />
          <meshStandardMaterial color="#E7DED0" roughness={0.92} />
        </mesh>
        <mesh position={[0, 0.96, 0]} castShadow material={travMat}>
          <cylinderGeometry args={[0.09, 0.13, 0.32, 16]} />
        </mesh>
        {[-0.95, 0, 0.95].map((x) =>
          [-0.36, 0.36].map((z) => (
            <group key={`setting-${x}-${z}`} position={[x, 0.79, z]}>
              <mesh>
                <cylinderGeometry args={[0.14, 0.12, 0.02, 16]} />
                <meshStandardMaterial color="#FAF8F4" roughness={0.2} />
              </mesh>
              <mesh position={[0, 0.025, 0]}>
                <cylinderGeometry args={[0.08, 0.06, 0.03, 14]} />
                <meshStandardMaterial color="#EDE5D8" roughness={0.25} />
              </mesh>
              <mesh position={[0.17, 0.07, z > 0 ? -0.05 : 0.05]} material={smokedGlassMat}>
                <cylinderGeometry args={[0.032, 0.018, 0.12, 12]} />
              </mesh>
              <mesh position={[-0.17, 0.01, 0]} material={champagneMat}>
                <boxGeometry args={[0.015, 0.008, 0.16]} />
              </mesh>
            </group>
          ))
        )}

        {/* 6 Sculpted Bouclé & Walnut Chairs */}
        {[-0.95, 0, 0.95].map((x) =>
          [-0.78, 0.78].map((z) => (
            <group key={`${x}-${z}`} position={[x, 0, z]}>
              <mesh position={[0, 0.44, 0]} castShadow material={boucleMat}>
                <cylinderGeometry args={[0.24, 0.22, 0.12, 16]} />
              </mesh>
              <mesh position={[0, 0.22, 0]} castShadow material={walnutMat}>
                <cylinderGeometry args={[0.04, 0.18, 0.42, 12]} />
              </mesh>
              <mesh
                position={[0, 0.66, z > 0 ? 0.18 : -0.18]}
                castShadow
                material={boucleMat}
              >
                <boxGeometry args={[0.42, 0.34, 0.1]} />
              </mesh>
            </group>
          ))
        )}

        {/* Multi-Tier Brushed Champagne & Crystal Linear Dining Chandelier */}
        <group position={[0, 2.38, 0]}>
          {[-0.85, 0.85].map((rx) => (
            <mesh key={rx} position={[rx, 0.6, 0]} material={champagneMat}>
              <cylinderGeometry args={[0.012, 0.012, 1.2, 8]} />
            </mesh>
          ))}
          <mesh position={[0, 0.04, 0]} material={champagneMat}>
            <boxGeometry args={[2.55, 0.045, 0.08]} />
          </mesh>
          {/* Twin Ring & Staggered Illuminated Crystal Drops */}
          {[-0.95, -0.48, 0, 0.48, 0.95].map((dx, di) => (
            <group key={dx} position={[dx, -0.14 - (di % 2) * 0.06, 0]}>
              <mesh position={[0, 0.1, 0]} material={champagneMat}>
                <cylinderGeometry args={[0.008, 0.008, 0.18, 6]} />
              </mesh>
              <mesh>
                <cylinderGeometry args={[0.042, 0.042, 0.16, 12]} />
                <meshStandardMaterial
                  color="#FFF6E2"
                  emissive="#FFD18A"
                  emissiveIntensity={isNight ? 2.1 : 0.65}
                  roughness={0.14}
                />
              </mesh>
            </group>
          ))}
        </group>
        <MoneyPlant position={[3.45, 0, -2.55]} scale={0.95} potMat={travMat} />

        {/* Illuminated Open-Cavity Glass-Front Crockery Display Vitrine & Sideboard (East Wall) */}
        <group position={[3.85, 0, 0]}>
          {/* Lower Walnut Sideboard + Drawers + Champagne Pulls */}
          <mesh position={[0, 0.45, 0]} castShadow material={walnutMat}>
            <boxGeometry args={[0.56, 0.88, 2.2]} />
          </mesh>
          {[-0.72, 0, 0.72].map((z) => (
            <mesh key={`sb-pull-${z}`} position={[-0.29, 0.64, z]} material={champagneMat}>
              <boxGeometry args={[0.02, 0.025, 0.34]} />
            </mesh>
          ))}
          <mesh position={[0, 0.92, 0]} material={marbleMat}>
            <boxGeometry args={[0.6, 0.05, 2.24]} />
          </mesh>

          {/* Open-Cavity Upper Vitrine Frame (Back, Top, Bottom & Side Walls so inside Crockery glows clearly) */}
          <mesh position={[0.23, 1.9, 0]} castShadow material={charcoalMat}>
            <boxGeometry args={[0.08, 1.85, 2.15]} />
          </mesh>
          {[-1.04, 1.04].map((z) => (
            <mesh key={`vit-side-${z}`} position={[0.03, 1.9, z]} castShadow material={charcoalMat}>
              <boxGeometry args={[0.46, 1.85, 0.07]} />
            </mesh>
          ))}
          <mesh position={[0.03, 2.8, 0]} castShadow material={charcoalMat}>
            <boxGeometry args={[0.46, 0.07, 2.15]} />
          </mesh>

          {/* Smoked Glass Front Doors + Champagne Frame Handles */}
          <mesh position={[-0.2, 1.9, 0]} material={smokedGlassMat}>
            <boxGeometry args={[0.03, 1.72, 2.02]} />
          </mesh>
          {[-0.12, 0.12].map((z) => (
            <mesh key={`vit-h-${z}`} position={[-0.22, 1.78, z]} material={champagneMat}>
              <boxGeometry args={[0.02, 0.42, 0.02]} />
            </mesh>
          ))}

          {/* 3 Warm Backlit Shelves Packed with Dinnerware, Porcelain Bowls, Wine Glasses & Platters */}
          {[1.32, 1.82, 2.32].map((y, sIdx) => (
            <group key={y} position={[0.01, y, 0]}>
              <mesh material={walnutMat}>
                <boxGeometry args={[0.38, 0.03, 2.0]} />
              </mesh>
              <mesh position={[0.16, 0.42, 0]}>
                <boxGeometry args={[0.025, 0.025, 1.94]} />
                <meshStandardMaterial
                  color="#FFE2B3"
                  emissive="#FFB95E"
                  emissiveIntensity={ledGlow}
                />
              </mesh>

              {/* Bottom Shelf: Stacked Fine Bone-China Dinner Plates & Soup Tureen */}
              {sIdx === 0 && (
                <>
                  {[-0.65, 0.65].map((z) => (
                    <group key={`plates-${z}`} position={[-0.02, 0.02, z]}>
                      {[0, 0.028, 0.056, 0.084, 0.112].map((py, pi) => (
                        <mesh key={pi} position={[0, py, 0]} castShadow>
                          <cylinderGeometry args={[0.145, 0.12, 0.02, 18]} />
                          <meshStandardMaterial color={pi % 2 === 0 ? "#FAF8F4" : "#EDE5D8"} roughness={0.18} />
                        </mesh>
                      ))}
                    </group>
                  ))}
                  {/* Central Soup Tureen / Ceramic Bowl with Champagne Knob */}
                  <group position={[-0.02, 0.1, 0]}>
                    <mesh castShadow>
                      <cylinderGeometry args={[0.15, 0.1, 0.16, 18]} />
                      <meshStandardMaterial color="#FAF8F4" roughness={0.2} />
                    </mesh>
                    <mesh position={[0, 0.1, 0]} material={champagneMat}>
                      <sphereGeometry args={[0.028, 10, 10]} />
                    </mesh>
                  </group>
                </>
              )}

              {/* Middle Shelf: Stemmed Wine Glasses, Crystal Decanter & Teapot + Teacups */}
              {sIdx === 1 && (
                <>
                  {[-0.78, -0.58, -0.38].map((gz) => (
                    <group key={`goblet-${gz}`} position={[-0.02, 0.02, gz]}>
                      <mesh position={[0, 0.01, 0]} material={smokedGlassMat}>
                        <cylinderGeometry args={[0.04, 0.04, 0.01, 12]} />
                      </mesh>
                      <mesh position={[0, 0.075, 0]} material={champagneMat}>
                        <cylinderGeometry args={[0.008, 0.008, 0.12, 8]} />
                      </mesh>
                      <mesh position={[0, 0.17, 0]} material={smokedGlassMat}>
                        <cylinderGeometry args={[0.046, 0.025, 0.095, 14]} />
                      </mesh>
                    </group>
                  ))}
                  {/* Porcelain Teapot & 2 Cups + Saucers */}
                  <group position={[-0.02, 0.09, 0.1]}>
                    <mesh castShadow>
                      <cylinderGeometry args={[0.085, 0.095, 0.14, 16]} />
                      <meshStandardMaterial color="#EDE5D8" roughness={0.18} />
                    </mesh>
                    <mesh position={[0, 0.09, 0]} material={champagneMat}>
                      <sphereGeometry args={[0.022, 10, 10]} />
                    </mesh>
                  </group>
                  {[0.46, 0.72].map((cz) => (
                    <group key={`cup-${cz}`} position={[-0.02, 0.055, cz]}>
                      <mesh>
                        <cylinderGeometry args={[0.045, 0.032, 0.075, 14]} />
                        <meshStandardMaterial color="#FAF8F4" roughness={0.16} />
                      </mesh>
                      <mesh position={[0, -0.038, 0]}>
                        <cylinderGeometry args={[0.068, 0.055, 0.012, 14]} />
                        <meshStandardMaterial color="#EDE5D8" roughness={0.2} />
                      </mesh>
                    </group>
                  ))}
                </>
              )}

              {/* Top Shelf: Vertical Display Charger Platters & Crystal Pitchers */}
              {sIdx === 2 && (
                <>
                  {[-0.65, 0.65].map((pz) => (
                    <mesh key={`platter-${pz}`} position={[0.06, 0.19, pz]} rotation={[0, -Math.PI / 2 + 0.12, 0]} castShadow>
                      <cylinderGeometry args={[0.17, 0.17, 0.024, 22]} />
                      <meshStandardMaterial color="#FAF8F4" roughness={0.18} />
                    </mesh>
                  ))}
                  {[-0.2, 0.2].map((dz, di) => (
                    <mesh key={`decanter-${dz}`} position={[-0.02, 0.16, dz]} material={di === 0 ? champagneMat : travMat}>
                      <cylinderGeometry args={[0.045, 0.085, 0.28, 16]} />
                    </mesh>
                  ))}
                </>
              )}
            </group>
          ))}
        </group>
      </group>
    </group>
  );
}

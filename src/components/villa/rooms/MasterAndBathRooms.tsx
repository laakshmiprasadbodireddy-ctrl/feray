"use client";

import React from "react";
import * as THREE from "three";
import {
  ACSlotGrille,
  AloeVeraPlant,
  CeilingFan,
  CurtainsAndSheers,
  MoneyPlant,
  SnakePlant,
  Switchboard,
  WallSconce,
  WovenFloorMat,
} from "./ArchitecturalDetails";
import type { RoomMaterialProps } from "./KitchenRoom";

function LuxuryBathroomModule({
  position,
  mats,
  includeTub = false,
}: {
  position: [number, number, number];
  mats: RoomMaterialProps;
  includeTub?: boolean;
}) {
  const {
    walnutMat,
    marbleMat,
    travMat,
    champagneMat,
    charcoalMat,
    plasterMat,
    smokedGlassMat,
    tileMat,
    bathTileMat,
    ledGlow,
    onToggleLights,
  } = mats;

  return (
    <group position={position}>
      {/* Anti-Skid Porcelain Tile Floor */}
      <mesh position={[0, 0.02, 0]} receiveShadow material={tileMat}>
        <boxGeometry args={[2.5, 0.03, 3.6]} />
      </mesh>
      {/* Distinct Dark Slate-Herringbone Feature Wall Dado + Wet-Zone Shower Floor Tile */}
      <mesh position={[0, 1.65, -1.75]} material={bathTileMat}>
        <boxGeometry args={[2.45, 3.25, 0.08]} />
      </mesh>
      <mesh position={[0.62, 0.038, -1.05]} receiveShadow material={bathTileMat}>
        <boxGeometry args={[1.18, 0.015, 1.38]} />
      </mesh>
      <mesh position={[-1.2, 1.05, 0]} receiveShadow material={bathTileMat}>
        <boxGeometry args={[0.04, 2.0, 3.5]} />
      </mesh>
      <mesh position={[-1.17, 2.06, 0]} material={champagneMat}>
        <boxGeometry args={[0.05, 0.03, 3.5]} />
      </mesh>

      {/* Glass Shower Enclosure + Rain Shower + Hand Shower + Shampoo Niche + Floor Drain */}
      <group position={[0.62, 0, -1.05]}>
        <mesh position={[-0.6, 1.15, 0]} material={smokedGlassMat}>
          <boxGeometry args={[0.04, 2.25, 1.4]} />
        </mesh>
        <mesh position={[-0.6, 2.27, 0]} material={champagneMat}>
          <boxGeometry args={[0.05, 0.03, 1.42]} />
        </mesh>
        {/* Rain Shower Arm & Overhead Rose */}
        <mesh position={[0, 2.2, -0.5]} material={champagneMat}>
          <boxGeometry args={[0.03, 0.03, 0.42]} />
        </mesh>
        <mesh position={[0, 2.16, -0.3]} material={champagneMat}>
          <cylinderGeometry args={[0.16, 0.16, 0.025, 16]} />
        </mesh>
        {/* Mixer Valve, Diverter & Hand Shower */}
        <mesh position={[0.25, 1.12, -0.66]} material={champagneMat}>
          <boxGeometry args={[0.16, 0.24, 0.03]} />
        </mesh>
        <mesh position={[-0.25, 1.25, -0.66]} material={champagneMat}>
          <cylinderGeometry args={[0.015, 0.015, 0.24, 8]} />
        </mesh>
        {/* Recessed Shampoo Niche with Bottles */}
        <mesh position={[0, 1.32, -0.65]} material={travMat}>
          <boxGeometry args={[0.45, 0.28, 0.06]} />
        </mesh>
        {[-0.1, 0.05].map((x) => (
          <mesh key={x} position={[x, 1.28, -0.6]} material={champagneMat}>
            <cylinderGeometry args={[0.028, 0.028, 0.14, 10]} />
          </mesh>
        ))}
        {/* Linear Floor Drain */}
        <mesh position={[0, 0.048, 0]} material={champagneMat}>
          <boxGeometry args={[0.65, 0.01, 0.07]} />
        </mesh>
      </group>

      {/* Contoured Ceramic Western Toilet + Concealed Cistern + Flush Plate + Health Faucet + Roll Holder */}
      <group position={[-0.75, 0, -1.2]}>
        {/* Concealed Cistern & Quartz Top Ledge */}
        <mesh position={[0, 0.62, -0.45]} material={travMat}>
          <boxGeometry args={[0.72, 1.2, 0.22]} />
        </mesh>
        <mesh position={[0, 1.23, -0.45]} material={marbleMat}>
          <boxGeometry args={[0.75, 0.03, 0.25]} />
        </mesh>
        {/* Ceramic Pedestal Base + Tapered Bowl + Seat Rim + Slightly Contoured Closed Lid */}
        <mesh position={[0, 0.2, -0.14]} castShadow>
          <cylinderGeometry args={[0.15, 0.12, 0.34, 18]} />
          <meshStandardMaterial color="#FAF8F4" roughness={0.14} />
        </mesh>
        <mesh position={[0, 0.39, -0.06]} castShadow>
          <cylinderGeometry args={[0.21, 0.15, 0.16, 22]} />
          <meshStandardMaterial color="#FAF8F4" roughness={0.12} />
        </mesh>
        <mesh position={[0, 0.48, -0.05]}>
          <cylinderGeometry args={[0.215, 0.215, 0.028, 22]} />
          <meshStandardMaterial color="#EDE8DF" roughness={0.16} />
        </mesh>
        <mesh position={[0, 0.67, -0.3]} rotation={[-0.08, 0, 0]}>
          <boxGeometry args={[0.38, 0.38, 0.03]} />
          <meshStandardMaterial color="#FAF8F4" roughness={0.15} />
        </mesh>
        {/* Dual-Flush Brass Plate, Health Faucet Spray & Wall Tissue Roll Hanger */}
        <mesh position={[0, 0.96, -0.33]} material={champagneMat}>
          <boxGeometry args={[0.22, 0.14, 0.02]} />
        </mesh>
        <mesh position={[0.38, 0.56, -0.2]} material={champagneMat}>
          <cylinderGeometry args={[0.018, 0.018, 0.14, 10]} />
        </mesh>
        <group position={[-0.36, 0.58, -0.12]}>
          <mesh material={champagneMat}>
            <boxGeometry args={[0.03, 0.03, 0.14]} />
          </mesh>
          <mesh position={[0.04, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.048, 0.048, 0.11, 14]} />
            <meshStandardMaterial color="#FAF8F4" roughness={0.85} />
          </mesh>
        </group>
      </group>

      {/* Wall-Mounted Brass Robe & Towel Hangers + Hanging Robes (Dry Zone East Wall) */}
      <group position={[1.16, 1.48, 0.45]}>
        <mesh material={walnutMat}>
          <boxGeometry args={[0.04, 0.12, 0.95]} />
        </mesh>
        {[-0.32, 0, 0.32].map((hz, hIdx) => (
          <group key={hz} position={[-0.04, 0, hz]}>
            <mesh material={champagneMat}>
              <cylinderGeometry args={[0.016, 0.016, 0.06, 10]} />
            </mesh>
            {/* Hanging Bath Towel / Robe Silhouette */}
            <mesh position={[-0.02, -0.36, 0]} castShadow>
              <boxGeometry args={[0.045, 0.68, 0.2]} />
              <meshStandardMaterial
                color={hIdx === 1 ? "#B49A78" : "#EDE5D8"}
                roughness={0.92}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* Architectural Vanity Backing Partition Wall + Floating Walnut Vanity Cupboard */}
      <group position={[-0.85, 0, 0.65]}>
        <mesh position={[-0.33, 1.25, 0]} castShadow receiveShadow material={travMat}>
          <boxGeometry args={[0.1, 2.5, 1.75]} />
        </mesh>
        <mesh position={[0, 0.55, 0]} castShadow material={walnutMat}>
          <boxGeometry args={[0.54, 0.48, 1.45]} />
        </mesh>
        <mesh position={[0, 0.81, 0]} material={marbleMat}>
          <boxGeometry args={[0.58, 0.05, 1.5]} />
        </mesh>
        {/* Vessel Washbasin & Mixer Tap */}
        <mesh position={[0.02, 0.9, 0]}>
          <cylinderGeometry args={[0.22, 0.17, 0.14, 20]} />
          <meshStandardMaterial color="#FAF8F4" roughness={0.15} />
        </mesh>
        <mesh position={[-0.18, 0.94, 0]} material={champagneMat}>
          <cylinderGeometry args={[0.02, 0.022, 0.22, 10]} />
        </mesh>
        {/* Soap Dispenser & Toothbrush Holder */}
        <mesh position={[-0.12, 0.91, 0.34]} material={champagneMat}>
          <cylinderGeometry args={[0.026, 0.028, 0.14, 10]} />
        </mesh>
        <mesh position={[-0.12, 0.89, -0.34]} material={travMat}>
          <cylinderGeometry args={[0.032, 0.032, 0.1, 10]} />
        </mesh>
        {/* Backlit Architectural Mirror */}
        <mesh position={[-0.25, 1.62, 0]}>
          <boxGeometry args={[0.04, 1.05, 1.15]} />
          <meshStandardMaterial color="#CED6DC" roughness={0.05} metalness={0.92} />
        </mesh>
        <mesh position={[-0.27, 1.62, 0]}>
          <boxGeometry args={[0.02, 1.12, 1.22]} />
          <meshStandardMaterial color="#FFE2B3" emissive="#FFB95E" emissiveIntensity={ledGlow * 0.7} />
        </mesh>
        {/* Towel Rail + Hand Towel + Woven Bath Floor Mat + Laundry Basket */}
        <mesh position={[0.29, 0.65, 0.55]} material={champagneMat}>
          <boxGeometry args={[0.03, 0.03, 0.48]} />
        </mesh>
        <mesh position={[0.31, 0.52, 0.55]}>
          <boxGeometry args={[0.04, 0.26, 0.35]} />
          <meshStandardMaterial color="#EDE5D8" roughness={0.92} />
        </mesh>
        <AloeVeraPlant position={[-0.12, 0.84, 0.56]} scale={0.5} potMat={travMat} />
        <WovenFloorMat
          position={[0.62, 0.035, 0]}
          size={[0.65, 1.05]}
          baseColor="#E7DED0"
          borderColor="#B49A78"
        />
        <mesh position={[0.1, 0.28, 1.05]} material={travMat}>
          <cylinderGeometry args={[0.18, 0.15, 0.52, 14]} />
        </mesh>
      </group>

      {includeTub && (
        <mesh position={[0.68, 0.34, 0.95]} castShadow material={travMat}>
          <cylinderGeometry args={[0.54, 0.45, 0.62, 24]} />
        </mesh>
      )}

      {/* Exhaust Fan + Safe Dry-Zone Switchboard + Bathroom Snake Plant */}
      <mesh position={[0, 3.25, 0]} material={charcoalMat}>
        <boxGeometry args={[0.32, 0.04, 0.32]} />
      </mesh>
      <Switchboard
        position={[-1.08, 1.25, 1.55]}
        rotation={[0, Math.PI / 2, 0]}
        onToggleLights={onToggleLights}
        plateMat={plasterMat}
        accentMat={champagneMat}
      />
      <SnakePlant position={[0.85, 0.03, 1.45]} scale={0.62} potMat={travMat} />
    </group>
  );
}

export function MasterAndGuestSuites({ mats }: { mats: RoomMaterialProps }) {
  const {
    boucleMat,
    walnutMat,
    oakMat,
    marbleMat,
    travMat,
    champagneMat,
    charcoalMat,
    plasterMat,
    smokedGlassMat,
    linenMat,
    saddleLeatherMat,
    ledGlow,
    onToggleLights,
  } = mats;

  return (
    <group>
      {/* ================= 01. FIRST FLOOR MASTER BEDROOM, WARDROBE & SPA BATH ================= */}
      <group position={[-8.4, 4.03, -2.5]}>
        {/* Area Rug */}
        <WovenFloorMat
          position={[0.4, 0.005, 0]}
          size={[4.5, 4.4]}
          baseColor="#D8CEBE"
          borderColor="#8B735B"
        />

        {/* King Bed, Headboard, Mattress, Layered Waffle Duvet Blanket, Top Fold & Pillows */}
        <mesh position={[0, 0.18, 0]} castShadow receiveShadow material={walnutMat}>
          <boxGeometry args={[2.5, 0.32, 2.3]} />
        </mesh>
        <mesh position={[0.05, 0.44, 0]} castShadow material={boucleMat}>
          <boxGeometry args={[2.25, 0.28, 2.05]} />
        </mesh>
        {/* Sculpted Puffed Waffle-Weave Master Duvet Blanket + Folded Top Cuff + Taupe Runner */}
        <mesh position={[0.34, 0.6, 0]} castShadow material={linenMat}>
          <boxGeometry args={[1.55, 0.08, 2.1]} />
        </mesh>
        <mesh position={[-0.36, 0.635, 0]} castShadow material={plasterMat}>
          <boxGeometry args={[0.24, 0.09, 2.12]} />
        </mesh>
        <mesh position={[0.78, 0.65, 0]}>
          <boxGeometry args={[0.56, 0.035, 2.14]} />
          <meshStandardMaterial color="#8B735B" roughness={0.92} />
        </mesh>
        <mesh position={[-1.08, 0.78, 0]} castShadow material={boucleMat}>
          <boxGeometry args={[0.18, 1.22, 2.5]} />
        </mesh>
        {/* 4 Layered Pillows */}
        {[-0.56, 0.56].map((z) => (
          <group key={z}>
            <mesh position={[-0.84, 0.68, z]} rotation={[0, 0, -0.22]} material={plasterMat}>
              <boxGeometry args={[0.34, 0.18, 0.78]} />
            </mesh>
            <mesh position={[-0.64, 0.63, z]} rotation={[0, 0, -0.35]}>
              <boxGeometry args={[0.26, 0.14, 0.62]} />
              <meshStandardMaterial color="#C4A77D" roughness={0.88} />
            </mesh>
          </group>
        ))}
        {/* Foot-of-Bed Bench */}
        <mesh position={[1.72, 0.26, 0]} castShadow material={boucleMat}>
          <boxGeometry args={[0.52, 0.42, 1.75]} />
        </mesh>

        {/* Floating Walnut Nightstands, Alabaster Lamps, Reading Sconces & Bedside Switches */}
        {[-1.58, 1.58].map((z) => (
          <group key={z} position={[-0.85, 0.45, z]}>
            <mesh castShadow material={walnutMat}>
              <boxGeometry args={[0.5, 0.22, 0.56]} />
            </mesh>
            <mesh position={[0, 0.26, 0]}>
              <sphereGeometry args={[0.13, 14, 14]} />
              <meshStandardMaterial
                color="#FFF5E0"
                emissive="#FFD18A"
                emissiveIntensity={ledGlow}
                roughness={0.2}
              />
            </mesh>
            <WallSconce
              position={[-0.3, 0.62, 0]}
              rotation={[0, Math.PI / 2, 0]}
              champagneMat={champagneMat}
              ledGlow={ledGlow}
            />
            <Switchboard
              position={[-0.3, 0.22, z > 0 ? -0.15 : 0.15]}
              rotation={[0, Math.PI / 2, 0]}
              onToggleLights={onToggleLights}
              plateMat={plasterMat}
              accentMat={champagneMat}
            />
          </group>
        ))}

        {/* Master Bedroom Opposite Wall: Floating Walnut TV Console + 65" TV + Dressing Table */}
        <group position={[4.5, 0, 0]}>
          <mesh position={[0, 0.35, 0]} castShadow material={walnutMat}>
            <boxGeometry args={[0.48, 0.46, 2.4]} />
          </mesh>
          <mesh position={[0.12, 1.38, 0]}>
            <boxGeometry args={[0.05, 0.95, 1.65]} />
            <meshStandardMaterial color="#101010" roughness={0.12} metalness={0.5} />
          </mesh>
          {/* Dressing Table + Oval Backlit Mirror + Stool */}
          <group position={[0, 0, 3.2]}>
            <mesh position={[0, 0.74, 0]} castShadow material={walnutMat}>
              <boxGeometry args={[0.52, 0.12, 1.35]} />
            </mesh>
            <mesh position={[0.2, 1.48, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.44, 0.44, 0.04, 24]} />
              <meshStandardMaterial color="#CED6DC" roughness={0.05} metalness={0.9} />
            </mesh>
            <mesh position={[-0.45, 0.24, 0]} castShadow material={boucleMat}>
              <cylinderGeometry args={[0.24, 0.22, 0.46, 16]} />
            </mesh>
          </group>
        </group>

        {/* Master Reading Lounge Chair, Side Table, Plant & Window Curtains */}
        <group position={[-1.4, 0, 4.8]} rotation={[0, 0.4, 0]}>
          <mesh position={[0, 0.24, 0]} castShadow material={boucleMat}>
            <boxGeometry args={[0.82, 0.36, 0.82]} />
          </mesh>
          <mesh position={[-0.32, 0.56, 0]} castShadow material={boucleMat}>
            <boxGeometry args={[0.16, 0.42, 0.82]} />
          </mesh>
          <mesh position={[0.68, 0.25, 0.4]} castShadow material={travMat}>
            <cylinderGeometry args={[0.26, 0.26, 0.48, 16]} />
          </mesh>
        </group>
        <CurtainsAndSheers
          position={[0.8, 1.68, 7.15]}
          width={7.2}
          height={3.1}
          drapeMat={boucleMat}
          trackMat={charcoalMat}
        />
        <CeilingFan
          position={[0.4, 3.22, 0]}
          walnutMat={walnutMat}
          champagneMat={champagneMat}
          ledGlow={ledGlow}
        />
        <ACSlotGrille position={[0.8, 3.28, 6.2]} length={2.0} />
        <SnakePlant position={[3.6, 0, 5.4]} scale={0.98} potMat={travMat} />
        <MoneyPlant position={[4.5, 0.78, 3.65]} scale={0.68} potMat={plasterMat} />

        {/* WALK-IN WARDROBE ALMIRAH WITH CLOTHES HANGERS, FOLDED STACKS, SHOE SHELVES & DRESSING ISLAND */}
        <group position={[-0.4, 0, -5.6]}>
          {/* Open-Cavity Walnut Almirah Carcass (Back, Top, Bottom & Vertical Dividers) */}
          <mesh position={[0, 1.55, -0.34]} castShadow material={walnutMat}>
            <boxGeometry args={[4.8, 3.05, 0.08]} />
          </mesh>
          <mesh position={[0, 3.04, 0]} castShadow material={walnutMat}>
            <boxGeometry args={[4.8, 0.08, 0.74]} />
          </mesh>
          <mesh position={[0, 0.06, 0]} castShadow material={walnutMat}>
            <boxGeometry args={[4.8, 0.1, 0.74]} />
          </mesh>
          {[-2.35, -1.16, 0, 1.16, 2.35].map((dx) => (
            <mesh key={dx} position={[dx, 1.55, 0]} castShadow material={walnutMat}>
              <boxGeometry args={[0.06, 2.98, 0.72]} />
            </mesh>
          ))}
          {[-1.75, -0.58, 0.58, 1.75].map((x) => (
            <group key={x} position={[x, 1.55, 0]}>
              <mesh position={[0, 0, 0.39]} material={smokedGlassMat}>
                <boxGeometry args={[1.08, 2.85, 0.03]} />
              </mesh>
              <mesh position={[0.44, 0, 0.41]} material={champagneMat}>
                <boxGeometry args={[0.025, 0.85, 0.03]} />
              </mesh>
              <mesh position={[0, 1.32, 0.2]}>
                <boxGeometry args={[0.98, 0.03, 0.04]} />
                <meshStandardMaterial color="#FFE2B3" emissive="#FFB95E" emissiveIntensity={ledGlow} />
              </mesh>
              {/* Hanging Rail + Curved Brass Hangers + Tailored Hanging Suits */}
              <mesh position={[0, 0.78, 0.12]} rotation={[0, 0, Math.PI / 2]} material={champagneMat}>
                <cylinderGeometry args={[0.018, 0.018, 0.96, 10]} />
              </mesh>
              {[-0.28, -0.08, 0.12, 0.3].map((gx, gi) => (
                <group key={gx} position={[gx, 0.4, 0.12]}>
                  <mesh position={[0, 0.35, 0]} rotation={[0, Math.PI / 2, 0]} material={champagneMat}>
                    <coneGeometry args={[0.12, 0.08, 3]} />
                  </mesh>
                  <mesh>
                    <boxGeometry args={[0.1, 0.68, 0.36]} />
                    <meshStandardMaterial
                      color={gi % 2 === 0 ? "#EDE5D8" : "#3E3834"}
                      roughness={0.85}
                    />
                  </mesh>
                </group>
              ))}
              {/* Middle Compartment Shelf with Folded Shirts & Sweaters */}
              <mesh position={[0, -0.22, 0.12]} material={walnutMat}>
                <boxGeometry args={[0.96, 0.03, 0.44]} />
              </mesh>
              {[-0.24, 0.24].map((fx, fi) => (
                <group key={fx} position={[fx, -0.14, 0.14]}>
                  <mesh>
                    <boxGeometry args={[0.28, 0.07, 0.32]} />
                    <meshStandardMaterial color={fi === 0 ? "#D8CEBE" : "#7A634E"} roughness={0.9} />
                  </mesh>
                  <mesh position={[0, 0.07, 0]}>
                    <boxGeometry args={[0.26, 0.06, 0.3]} />
                    <meshStandardMaterial color={fi === 0 ? "#49382D" : "#E7DED0"} roughness={0.9} />
                  </mesh>
                </group>
              ))}
              {/* Lower Angled Shoe Storage Shelves + Sculpted Shoe Pairs */}
              <mesh position={[0, -0.78, 0.12]} rotation={[0.18, 0, 0]} material={walnutMat}>
                <boxGeometry args={[0.96, 0.03, 0.44]} />
              </mesh>
              <mesh position={[0, -1.08, 0.12]} rotation={[0.18, 0, 0]} material={walnutMat}>
                <boxGeometry args={[0.96, 0.03, 0.44]} />
              </mesh>
              {[-0.25, 0.25].map((sx, si) => (
                <mesh key={sx} position={[sx, -0.72, 0.15]} material={si === 0 ? charcoalMat : saddleLeatherMat}>
                  <boxGeometry args={[0.16, 0.06, 0.24]} />
                </mesh>
              ))}
            </group>
          ))}
          {/* Center Dressing Island */}
          <group position={[0, 0.46, 2.0]}>
            <mesh castShadow receiveShadow material={walnutMat}>
              <boxGeometry args={[1.85, 0.88, 0.88]} />
            </mesh>
            <mesh position={[0, 0.46, 0]} material={marbleMat}>
              <boxGeometry args={[1.9, 0.05, 0.92]} />
            </mesh>
          </group>
        </group>

        {/* Master Spa Bathroom Alcove */}
        <LuxuryBathroomModule position={[3.6, 0, -5.2]} mats={mats} includeTub />
      </group>

      {/* ================= 02. GROUND FLOOR GUEST BEDROOM & EN-SUITE BATH (Z = -9.6 to -2.2) ================= */}
      <group position={[-8.2, 0.18, -5.8]}>
        {/* Coordinated Warm Oak & Ivory Linen Guest Suite */}
        <WovenFloorMat
          position={[0.4, 0.005, 0]}
          size={[3.8, 3.6]}
          baseColor="#DED6C8"
          borderColor="#8B735B"
        />
        {/* Queen Platform Bed + Quilted Waffle Blanket + Folded Blanket Throw */}
        <mesh position={[-1.0, 0.18, 0]} castShadow receiveShadow material={oakMat}>
          <boxGeometry args={[2.15, 0.3, 1.8]} />
        </mesh>
        <mesh position={[-0.95, 0.42, 0]} castShadow material={boucleMat}>
          <boxGeometry args={[1.98, 0.24, 1.65]} />
        </mesh>
        <mesh position={[-0.68, 0.56, 0]} castShadow material={linenMat}>
          <boxGeometry args={[1.38, 0.07, 1.7]} />
        </mesh>
        <mesh position={[-0.25, 0.605, 0]}>
          <boxGeometry args={[0.48, 0.035, 1.74]} />
          <meshStandardMaterial color="#9E7E5F" roughness={0.92} />
        </mesh>
        <mesh position={[-1.98, 0.72, 0]} castShadow material={oakMat}>
          <boxGeometry args={[0.14, 1.1, 1.95]} />
        </mesh>
        {[-0.4, 0.4].map((z) => (
          <mesh key={z} position={[-1.72, 0.6, z]} rotation={[0, 0, -0.22]} material={plasterMat}>
            <boxGeometry args={[0.34, 0.14, 0.62]} />
          </mesh>
        ))}

        {/* Nightstands + Lamps + Aloe Vera */}
        {[-1.25, 1.25].map((z, nIdx) => (
          <group key={z} position={[-1.75, 0.36, z]}>
            <mesh castShadow material={oakMat}>
              <boxGeometry args={[0.46, 0.36, 0.48]} />
            </mesh>
            <mesh position={[0, 0.32, 0]}>
              <cylinderGeometry args={[0.1, 0.12, 0.24, 12]} />
              <meshStandardMaterial
                color="#FFF4DF"
                emissive="#FFD18A"
                emissiveIntensity={ledGlow * 0.85}
              />
            </mesh>
            {nIdx === 1 && (
              <AloeVeraPlant position={[0.04, 0.18, 0.12]} scale={0.55} potMat={travMat} />
            )}
          </group>
        ))}

        {/* Detailed Guest Wardrobe Almirah (Glass-Front Left & Center Hang + Folded Stack Bay) */}
        <group position={[-1.2, 0, -3.4]}>
          {/* Back & Side Oak Almirah Frame */}
          <mesh position={[0, 1.35, -0.28]} castShadow material={oakMat}>
            <boxGeometry args={[2.34, 2.65, 0.08]} />
          </mesh>
          {[-1.13, 0, 1.13].map((px) => (
            <mesh key={px} position={[px, 1.35, 0]} castShadow material={oakMat}>
              <boxGeometry args={[0.06, 2.65, 0.64]} />
            </mesh>
          ))}
          <mesh position={[0, 2.64, 0]} castShadow material={oakMat}>
            <boxGeometry args={[2.34, 0.08, 0.66]} />
          </mesh>
          <mesh position={[0, 0.45, 0]} castShadow material={oakMat}>
            <boxGeometry args={[2.34, 0.88, 0.64]} />
          </mesh>
          {/* Left Bay: Hanging Rail + Brass Hangers + Tailored Shirts */}
          <mesh position={[-0.56, 2.25, 0.04]} rotation={[0, 0, Math.PI / 2]} material={champagneMat}>
            <cylinderGeometry args={[0.015, 0.015, 1.02, 10]} />
          </mesh>
          {[-0.86, -0.66, -0.46, -0.26].map((hx, hi) => (
            <group key={hx} position={[hx, 1.88, 0.04]}>
              <mesh position={[0, 0.34, 0]} rotation={[0, Math.PI / 2, 0]} material={champagneMat}>
                <coneGeometry args={[0.1, 0.07, 3]} />
              </mesh>
              <mesh>
                <boxGeometry args={[0.08, 0.64, 0.34]} />
                <meshStandardMaterial color={hi % 2 === 0 ? "#EAE2D4" : "#5A4738"} roughness={0.85} />
              </mesh>
            </group>
          ))}
          {/* Right Bay: Folded Blankets & Garment Stacks */}
          {[1.15, 1.65, 2.15].map((sy, si) => (
            <group key={sy} position={[0.56, sy, 0.04]}>
              <mesh material={oakMat}>
                <boxGeometry args={[1.04, 0.035, 0.52]} />
              </mesh>
              <mesh position={[-0.22, 0.08, 0]}>
                <boxGeometry args={[0.36, 0.11, 0.36]} />
                <meshStandardMaterial color={si % 2 === 0 ? "#D6C5B0" : "#8A6F56"} roughness={0.9} />
              </mesh>
              <mesh position={[0.24, 0.07, 0]}>
                <boxGeometry args={[0.34, 0.09, 0.34]} />
                <meshStandardMaterial color="#FAF8F4" roughness={0.9} />
              </mesh>
            </group>
          ))}
          {/* Translucent Smoked-Glass Almirah Doors & Champagne Handles */}
          {[-0.56, 0.56].map((x) => (
            <group key={x}>
              <mesh position={[x, 1.75, 0.33]} material={smokedGlassMat}>
                <boxGeometry args={[1.06, 1.72, 0.025]} />
              </mesh>
              <mesh position={[x + (x < 0 ? 0.42 : -0.42), 1.45, 0.36]} material={champagneMat}>
                <boxGeometry args={[0.025, 0.72, 0.025]} />
              </mesh>
            </group>
          ))}
        </group>

        {/* Guest Study Desk & Chair */}
        <group position={[1.15, 0, -3.35]}>
          <mesh position={[0, 0.72, 0]} castShadow material={oakMat}>
            <boxGeometry args={[1.45, 0.06, 0.68]} />
          </mesh>
          {[-0.62, 0.62].map((x) => (
            <mesh key={x} position={[x, 0.36, 0]} material={charcoalMat}>
              <boxGeometry args={[0.05, 0.72, 0.6]} />
            </mesh>
          ))}
          <mesh position={[0, 0.44, 0.55]} castShadow material={saddleLeatherMat}>
            <boxGeometry args={[0.48, 0.08, 0.48]} />
          </mesh>
          <MoneyPlant position={[0.45, 0.75, 0.08]} scale={0.52} potMat={plasterMat} />
        </group>

        {/* Guest Room Ceiling Fan, Switchboard & Snake Plant */}
        <CeilingFan
          position={[-0.6, 3.22, 0]}
          walnutMat={oakMat}
          champagneMat={champagneMat}
          ledGlow={ledGlow}
        />
        <Switchboard
          position={[0.6, 1.25, 3.35]}
          rotation={[0, Math.PI, 0]}
          onToggleLights={onToggleLights}
          plateMat={plasterMat}
          accentMat={champagneMat}
        />
        <SnakePlant position={[1.1, 0, 2.1]} scale={0.82} potMat={travMat} />

        {/* En-Suite Guest Bathroom & Powder Room */}
        <LuxuryBathroomModule position={[3.6, 0, -1.8]} mats={mats} includeTub={false} />
      </group>
    </group>
  );
}

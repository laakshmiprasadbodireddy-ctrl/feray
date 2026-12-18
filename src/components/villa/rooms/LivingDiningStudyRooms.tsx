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

function TrophyAward({
  position,
  champagneMat,
  walnutMat,
  variant = "cup",
}: {
  position: [number, number, number];
  champagneMat: THREE.Material;
  walnutMat: THREE.Material;
  variant?: "cup" | "obelisk" | "ring";
}) {
  return (
    <group position={position}>
      {/* Walnut Plinth */}
      <mesh position={[0, 0.03, 0]} material={walnutMat}>
        <boxGeometry args={[0.14, 0.06, 0.14]} />
      </mesh>
      {variant === "cup" && (
        <>
          <mesh position={[0, 0.11, 0]} material={champagneMat}>
            <cylinderGeometry args={[0.025, 0.04, 0.1, 10]} />
          </mesh>
          <mesh position={[0, 0.21, 0]} material={champagneMat}>
            <cylinderGeometry args={[0.08, 0.04, 0.14, 14]} />
          </mesh>
        </>
      )}
      {variant === "obelisk" && (
        <mesh position={[0, 0.2, 0]} material={champagneMat}>
          <coneGeometry args={[0.05, 0.28, 4]} />
        </mesh>
      )}
      {variant === "ring" && (
        <mesh position={[0, 0.17, 0]} rotation={[0, Math.PI / 2, 0]} material={champagneMat}>
          <torusGeometry args={[0.085, 0.016, 10, 24]} />
        </mesh>
      )}
    </group>
  );
}

export function LivingFoyerStudyAndExterior({
  mats,
  onSelectLiving,
  onSelectFireplace,
  onSelectStudy,
}: {
  mats: RoomMaterialProps;
  onSelectLiving: (e: { stopPropagation: () => void }) => void;
  onSelectFireplace: (e: { stopPropagation: () => void }) => void;
  onSelectStudy: (e: { stopPropagation: () => void }) => void;
}) {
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
    saddleLeatherMat,
    ledGlow,
    isNight,
    onToggleLights,
  } = mats;

  return (
    <group>
      {/* ================= 01. FOYER CONSOLE, MIRROR, RUG, ARTWORK & SCONCES ================= */}
      <group position={[2.35, 0.18, 1.4]}>
        <mesh position={[0, 0.78, 0]} castShadow material={marbleMat}>
          <boxGeometry args={[0.46, 0.06, 1.65]} />
        </mesh>
        {[-0.48, 0.48].map((z) => (
          <mesh key={z} position={[0, 0.39, z]} castShadow material={champagneMat}>
            <cylinderGeometry args={[0.13, 0.16, 0.76, 20]} />
          </mesh>
        ))}
        <mesh position={[0.66, 2.05, 0]}>
          <boxGeometry args={[0.04, 1.48, 1.08]} />
          <meshStandardMaterial color="#CED6DC" roughness={0.05} metalness={0.92} />
        </mesh>
        <mesh position={[0.63, 2.05, 0]}>
          <boxGeometry args={[0.02, 1.56, 1.16]} />
          <meshStandardMaterial color="#FFE2B3" emissive="#FFB95E" emissiveIntensity={ledGlow * 0.65} />
        </mesh>
        <mesh position={[0, 0.99, -0.35]} castShadow material={travMat}>
          <cylinderGeometry args={[0.09, 0.13, 0.36, 16]} />
        </mesh>
        <mesh position={[0, 1.02, 0.4]} material={champagneMat}>
          <cylinderGeometry args={[0.02, 0.08, 0.42, 12]} />
        </mesh>
        <WallSconce
          position={[0.65, 2.05, -0.82]}
          rotation={[0, -Math.PI / 2, 0]}
          champagneMat={champagneMat}
          ledGlow={ledGlow}
        />
        <WallSconce
          position={[0.65, 2.05, 0.82]}
          rotation={[0, -Math.PI / 2, 0]}
          champagneMat={champagneMat}
          ledGlow={ledGlow}
        />
        <Switchboard
          position={[0.65, 1.28, 1.9]}
          rotation={[0, -Math.PI / 2, 0]}
          onToggleLights={onToggleLights}
          plateMat={plasterMat}
          accentMat={champagneMat}
        />
      </group>

      <group position={[1.45, 0.18, 3.1]}>
        <mesh position={[0, 0.01, 0]} receiveShadow>
          <boxGeometry args={[2.1, 0.02, 1.8]} />
          <meshStandardMaterial color="#D8CEBE" roughness={0.95} />
        </mesh>
        {[-0.55, 0.55].map((z, i) => (
          <group key={z} position={[0.2, 0, z]} rotation={[0, i === 0 ? -0.45 : 0.45, 0]}>
            <mesh position={[0, 0.24, 0]} castShadow material={boucleMat}>
              <cylinderGeometry args={[0.36, 0.32, 0.36, 20]} />
            </mesh>
            <mesh position={[0.16, 0.52, 0]} castShadow material={boucleMat}>
              <boxGeometry args={[0.14, 0.38, 0.62]} />
            </mesh>
            <mesh position={[0, 0.04, 0]} material={walnutMat}>
              <cylinderGeometry args={[0.24, 0.24, 0.06, 16]} />
            </mesh>
          </group>
        ))}
        <mesh position={[-0.42, 0.22, 0]} castShadow material={champagneMat}>
          <cylinderGeometry args={[0.26, 0.26, 0.42, 20]} />
        </mesh>
      </group>
      {/* Foyer Entrance Woven Welcome Floor Mat (Directly inside Pivot Door) */}
      <WovenFloorMat
        position={[0, 0.18, 3.85]}
        size={[1.95, 0.96]}
        baseColor="#CBBBA3"
        borderColor="#49382D"
      />

      {/* Open-Frame Slatted Walnut & Champagne Foyer Shoe Rack + Visible Shoes + Aloe Vera */}
      <group position={[2.28, 0.18, 2.85]}>
        {/* Open Walnut Side Walls, Back Panel & Top Slab (Open toward Foyer -X) */}
        <mesh position={[0.19, 0.48, 0]} castShadow material={walnutMat}>
          <boxGeometry args={[0.04, 0.94, 1.32]} />
        </mesh>
        {[-0.63, 0.63].map((sz) => (
          <mesh key={sz} position={[0, 0.48, sz]} castShadow material={walnutMat}>
            <boxGeometry args={[0.42, 0.94, 0.05]} />
          </mesh>
        ))}
        <mesh position={[0, 0.93, 0]} castShadow material={walnutMat}>
          <boxGeometry args={[0.42, 0.04, 1.32]} />
        </mesh>
        {/* Top Cushion Seat Pad */}
        <mesh position={[0, 0.98, 0]} castShadow material={boucleMat}>
          <boxGeometry args={[0.44, 0.07, 1.34]} />
        </mesh>
        {/* 3 Slatted Open Shoe Shelves & Sculpted Pairs of Shoes */}
        {[0.18, 0.44, 0.7].map((sy, rIdx) => (
          <group key={sy} position={[0, sy, 0]}>
            <mesh material={oakMat}>
              <boxGeometry args={[0.38, 0.03, 1.2]} />
            </mesh>
            {[-0.38, 0.02, 0.4].map((sz, sIdx) => (
              <group key={sz} position={[-0.04, 0.055, sz]}>
                <mesh position={[0, 0, -0.05]} castShadow material={sIdx === rIdx % 3 ? champagneMat : charcoalMat}>
                  <boxGeometry args={[0.25, 0.08, 0.09]} />
                </mesh>
                <mesh position={[0, 0, 0.05]} castShadow material={sIdx === rIdx % 3 ? champagneMat : charcoalMat}>
                  <boxGeometry args={[0.25, 0.08, 0.09]} />
                </mesh>
              </group>
            ))}
          </group>
        ))}
        {/* Potted Aloe Vera beside Shoe Bench */}
        <AloeVeraPlant position={[-0.05, 1.02, -0.45]} scale={0.78} potMat={travMat} />
      </group>

      {/* Architectural Entry Snake Plants flanking Foyer */}
      <SnakePlant position={[-1.4, 0.18, 4.1]} scale={0.95} potMat={travMat} />
      <SnakePlant position={[-1.45, 0.18, 2.85]} scale={0.85} potMat={plasterMat} />

      {/* ================= 02. RIGHT OF ENTRANCE: LIVING ROOM WITH GRAND TV SHOWCASE WALL ================= */}
      <group position={[7.4, 0.18, 1.2]} onClick={onSelectLiving}>
        <WovenFloorMat
          position={[0, 0.005, -0.35]}
          size={[5.1, 4.4]}
          baseColor="#D7CCB8"
          borderColor="#8B735B"
        />
        {/* Sectional Sofa Base + Tufted Segmented Cushions + Bolsters + Draped Throw Blanket */}
        <mesh position={[0, 0.2, 0.85]} castShadow receiveShadow material={boucleMat}>
          <boxGeometry args={[3.9, 0.36, 1.05]} />
        </mesh>
        {[-1.25, -0.42, 0.42, 1.25].map((cx) => (
          <mesh key={cx} position={[cx, 0.42, 0.82]} castShadow material={boucleMat}>
            <boxGeometry args={[0.78, 0.12, 0.96]} />
          </mesh>
        ))}
        <mesh position={[-1.42, 0.2, -0.45]} castShadow receiveShadow material={boucleMat}>
          <boxGeometry args={[1.05, 0.36, 2.1]} />
        </mesh>
        <mesh position={[-1.42, 0.42, -0.45]} castShadow material={boucleMat}>
          <boxGeometry args={[0.96, 0.12, 1.98]} />
        </mesh>
        {/* Warm Woven Throw Blanket Draped over Chaise End */}
        <mesh position={[-1.42, 0.49, -1.02]}>
          <boxGeometry args={[0.94, 0.04, 0.72]} />
          <meshStandardMaterial color="#9E7E5F" roughness={0.94} />
        </mesh>
        <mesh position={[-1.42, 0.32, -1.42]}>
          <boxGeometry args={[0.94, 0.34, 0.04]} />
          <meshStandardMaterial color="#9E7E5F" roughness={0.94} />
        </mesh>
        <mesh position={[0, 0.04, 0.85]} material={walnutMat}>
          <boxGeometry args={[3.8, 0.06, 0.96]} />
        </mesh>
        <mesh position={[0, 0.58, 1.28]} castShadow material={boucleMat}>
          <boxGeometry args={[3.9, 0.44, 0.24]} />
        </mesh>
        <mesh position={[-1.82, 0.58, -0.25]} castShadow material={boucleMat}>
          <boxGeometry args={[0.24, 0.44, 2.5]} />
        </mesh>
        {/* Terracotta & Champagne Accent Pillows */}
        {[-1.35, -0.45, 0.45, 1.35].map((x, idx) => (
          <mesh key={x} position={[x, 0.58, 0.96]} rotation={[0.16, 0, idx % 2 === 0 ? 0.06 : -0.06]} castShadow>
            <boxGeometry args={[0.42, 0.36, 0.14]} />
            <meshStandardMaterial color={idx % 2 === 0 ? "#8A5236" : "#C4A77D"} roughness={0.85} />
          </mesh>
        ))}

        {/* Coffee Tables + Art Books + Tray & Candle + Aloe Vera */}
        <mesh position={[0.35, 0.18, -0.45]} castShadow receiveShadow material={travMat}>
          <boxGeometry args={[1.4, 0.34, 0.95]} />
        </mesh>
        <mesh position={[0.2, 0.37, -0.4]} material={walnutMat}>
          <boxGeometry args={[0.36, 0.04, 0.26]} />
        </mesh>
        <mesh position={[0.62, 0.37, -0.5]} material={champagneMat}>
          <cylinderGeometry args={[0.14, 0.14, 0.02, 16]} />
        </mesh>
        <mesh position={[1.35, 0.23, -0.85]} castShadow receiveShadow material={walnutMat}>
          <cylinderGeometry args={[0.44, 0.44, 0.44, 24]} />
        </mesh>
        <AloeVeraPlant position={[1.35, 0.45, -0.85]} scale={0.75} potMat={plasterMat} />

        {/* Accent Leather Lounge Chair + Tall Arched Floor Lamp */}
        <group position={[1.8, 0, -1.6]} rotation={[0, -0.7, 0]}>
          <mesh position={[0, 0.24, 0]} castShadow material={saddleLeatherMat}>
            <boxGeometry args={[0.78, 0.34, 0.78]} />
          </mesh>
          <mesh position={[0, 0.54, -0.3]} castShadow material={saddleLeatherMat}>
            <boxGeometry args={[0.78, 0.42, 0.16]} />
          </mesh>
        </group>
        <group position={[-2.25, 0, 1.15]}>
          <mesh position={[0, 0.03, 0]} material={marbleMat}>
            <cylinderGeometry args={[0.2, 0.2, 0.05, 16]} />
          </mesh>
          <mesh position={[0, 1.05, 0]} material={champagneMat}>
            <cylinderGeometry args={[0.02, 0.02, 2.05, 10]} />
          </mesh>
          <mesh position={[0.28, 1.98, 0]}>
            <sphereGeometry args={[0.16, 14, 14]} />
            <meshStandardMaterial color="#FFF5E0" emissive="#FFD18A" emissiveIntensity={ledGlow} />
          </mesh>
        </group>

        <CurtainsAndSheers
          position={[0.1, 1.72, 3.15]}
          width={7.4}
          height={3.2}
          drapeMat={boucleMat}
          trackMat={charcoalMat}
        />
        <MoneyPlant position={[-3.2, 0, 2.4]} scale={1.15} potMat={travMat} />
      </group>

      {/* GRAND TV SHOWCASE WALL UNIT: TROPHIES, PLANTS, BOOKS, SPEAKERS, SOUNDBAR & DISPLAY CUPBOARDS */}
      <group position={[10.85, 0.18, 0.2]} onClick={onSelectFireplace}>
        {/* Center Media Credenza + Soundbar */}
        <mesh position={[0, 0.28, 0]} castShadow receiveShadow material={walnutMat}>
          <boxGeometry args={[0.55, 0.48, 3.3]} />
        </mesh>
        {[-1.1, -0.36, 0.36, 1.1].map((z) => (
          <mesh key={z} position={[-0.28, 0.28, z]} material={champagneMat}>
            <boxGeometry args={[0.02, 0.18, 0.025]} />
          </mesh>
        ))}
        <mesh position={[-0.12, 0.58, 0]} material={charcoalMat}>
          <boxGeometry args={[0.14, 0.09, 1.45]} />
        </mesh>

        {/* Flanking Architectural Tower Speakers */}
        {[-1.85, 1.85].map((z) => (
          <mesh key={z} position={[0.05, 0.56, z]} castShadow material={walnutMat}>
            <boxGeometry args={[0.26, 1.1, 0.24]} />
          </mesh>
        ))}

        {/* FLANKING ILLUMINATED TV SHOWCASE TOWERS (Z = -2.75 & Z = +2.75) */}
        {[-2.75, 2.75].map((tz, sideIdx) => (
          <group key={tz} position={[0.02, 0, tz]}>
            {/* Walnut Showcase Backing & Outer Frame */}
            <mesh position={[0.22, 1.65, 0]} castShadow material={walnutMat}>
              <boxGeometry args={[0.14, 3.25, 1.55]} />
            </mesh>
            {/* Lower Closed Showcase Cupboard */}
            <mesh position={[0.02, 0.36, 0]} castShadow material={charcoalMat}>
              <boxGeometry args={[0.48, 0.68, 1.52]} />
            </mesh>
            <mesh position={[-0.23, 0.36, 0]} material={champagneMat}>
              <boxGeometry args={[0.02, 0.22, 0.03]} />
            </mesh>

            {/* 4 Backlit Display Shelves with Trophies, Potted Plants, Books & Vases */}
            {[0.88, 1.48, 2.08, 2.68].map((sy, shelfIdx) => (
              <group key={sy} position={[0.02, sy, 0]}>
                <mesh castShadow material={walnutMat}>
                  <boxGeometry args={[0.44, 0.04, 1.5]} />
                </mesh>
                {/* Warm Showcase Niche LED Strip */}
                <mesh position={[0.12, 0.54, 0]}>
                  <boxGeometry args={[0.03, 0.025, 1.42]} />
                  <meshStandardMaterial
                    color="#FFE2B3"
                    emissive="#FFB95E"
                    emissiveIntensity={ledGlow}
                  />
                </mesh>

                {/* Trophies, Crystal/Brass Awards, Money/Aloe Plants & Art Books on Showcase Shelves */}
                {shelfIdx % 2 === 0 ? (
                  <>
                    <TrophyAward
                      position={[-0.02, 0.02, -0.42]}
                      champagneMat={champagneMat}
                      walnutMat={walnutMat}
                      variant={sideIdx === 0 ? "cup" : "ring"}
                    />
                    <TrophyAward
                      position={[-0.02, 0.02, 0.05]}
                      champagneMat={champagneMat}
                      walnutMat={walnutMat}
                      variant="obelisk"
                    />
                    {/* Cascading Showcase Money Plant */}
                    <MoneyPlant
                      position={[-0.04, 0.02, 0.48]}
                      scale={0.62}
                      potMat={travMat}
                    />
                  </>
                ) : (
                  <>
                    <AloeVeraPlant
                      position={[-0.02, 0.02, -0.45]}
                      scale={0.64}
                      potMat={plasterMat}
                    />
                    {/* Stacked Hardcover Art Books */}
                    <mesh position={[0, 0.09, 0.06]} material={travMat}>
                      <boxGeometry args={[0.24, 0.14, 0.34]} />
                    </mesh>
                    <mesh position={[0, 0.18, 0.06]} material={charcoalMat}>
                      <boxGeometry args={[0.2, 0.05, 0.28]} />
                    </mesh>
                    <TrophyAward
                      position={[-0.02, 0.02, 0.48]}
                      champagneMat={champagneMat}
                      walnutMat={walnutMat}
                      variant={sideIdx === 0 ? "ring" : "cup"}
                    />
                  </>
                )}
              </group>
            ))}

            {/* Smoked Glass Side Showcase Trim */}
            <mesh position={[-0.2, 1.98, 0.76]} material={smokedGlassMat}>
              <boxGeometry args={[0.42, 2.55, 0.025]} />
            </mesh>
            <mesh position={[-0.2, 1.98, -0.76]} material={smokedGlassMat}>
              <boxGeometry args={[0.42, 2.55, 0.025]} />
            </mesh>
          </group>
        ))}

        {/* Tall Floor Snake Plant beside Showcase + Living Room Switchboard */}
        <SnakePlant position={[-0.1, 0, -3.85]} scale={1.08} potMat={travMat} />
        <Switchboard
          position={[-0.08, 1.32, 3.72]}
          rotation={[0, -Math.PI / 2, 0]}
          onToggleLights={onToggleLights}
          plateMat={plasterMat}
          accentMat={champagneMat}
        />
      </group>

      {/* ================= 03. REAR-RIGHT: EXECUTIVE STUDY (Z = -8.2, X: 4.5..11.2) ================= */}
      <group onClick={onSelectStudy}>
        <group position={[7.4, 0.18, -7.8]}>
          <mesh position={[0, 0.74, 0]} castShadow receiveShadow material={walnutMat}>
            <boxGeometry args={[2.35, 0.08, 1.12]} />
          </mesh>
          <mesh position={[-0.88, 0.36, 0]} castShadow material={travMat}>
            <boxGeometry args={[0.38, 0.72, 0.92]} />
          </mesh>
          <mesh position={[0.88, 0.36, 0]} castShadow material={travMat}>
            <boxGeometry args={[0.38, 0.72, 0.92]} />
          </mesh>
          {/* Ultrawide Monitor, Laptop, Keyboard & Mouse */}
          <mesh position={[0, 1.06, -0.22]} material={charcoalMat}>
            <boxGeometry args={[0.84, 0.42, 0.04]} />
          </mesh>
          <mesh position={[0, 0.83, -0.22]} material={champagneMat}>
            <boxGeometry args={[0.18, 0.08, 0.14]} />
          </mesh>
          <mesh position={[0.58, 0.79, 0.1]} material={charcoalMat}>
            <boxGeometry args={[0.36, 0.015, 0.26]} />
          </mesh>
          <mesh position={[0, 0.79, 0.14]} material={charcoalMat}>
            <boxGeometry args={[0.42, 0.012, 0.14]} />
          </mesh>
          {/* Leather Executive Chair */}
          <group position={[0, 0, 0.85]}>
            <mesh position={[0, 0.45, 0]} castShadow material={saddleLeatherMat}>
              <boxGeometry args={[0.58, 0.1, 0.58]} />
            </mesh>
            <mesh position={[0, 0.8, 0.24]} castShadow material={saddleLeatherMat}>
              <boxGeometry args={[0.54, 0.62, 0.1]} />
            </mesh>
            <mesh position={[0, 0.22, 0]} material={charcoalMat}>
              <cylinderGeometry args={[0.04, 0.22, 0.42, 12]} />
            </mesh>
          </group>
          <mesh position={[-0.75, 1.02, -0.2]} material={champagneMat}>
            <cylinderGeometry args={[0.02, 0.08, 0.48, 12]} />
          </mesh>
          <mesh position={[-0.75, 1.24, -0.2]} material={champagneMat}>
            <coneGeometry args={[0.16, 0.14, 16]} />
          </mesh>
        </group>

        {/* Closed Lower Storage Cupboards & Bookshelves along Rear Study Wall (Z = -9.1) */}
        <group position={[7.5, 0.18, -9.1]}>
          <mesh position={[0, 0.38, 0]} castShadow material={walnutMat}>
            <boxGeometry args={[7.2, 0.74, 0.52]} />
          </mesh>
          {[-2.8, -1.4, 0, 1.4, 2.8].map((x) => (
            <mesh key={x} position={[x, 0.45, 0.27]} material={champagneMat}>
              <boxGeometry args={[0.16, 0.025, 0.02]} />
            </mesh>
          ))}
          {[-2.6, -0.9, 0.9, 2.6].map((x, idx) => (
            <group key={x} position={[x, 1.72 + (idx % 2) * 0.78, -0.04]}>
              <mesh castShadow>
                <boxGeometry args={[0.42, 0.28, 0.24]} />
                <meshStandardMaterial color="#D4C6B2" roughness={0.75} />
              </mesh>
              <mesh position={[0.34, -0.02, 0]} castShadow>
                <boxGeometry args={[0.16, 0.24, 0.22]} />
                <meshStandardMaterial color="#252522" roughness={0.6} />
              </mesh>
            </group>
          ))}
        </group>

        <CeilingFan
          position={[7.5, 3.35, -7.8]}
          walnutMat={walnutMat}
          champagneMat={champagneMat}
          ledGlow={ledGlow}
        />
        <ACSlotGrille position={[7.5, 3.4, -8.8]} length={1.8} />
        <Switchboard
          position={[11.4, 1.28, -7.5]}
          rotation={[0, -Math.PI / 2, 0]}
          onToggleLights={onToggleLights}
          plateMat={plasterMat}
          accentMat={champagneMat}
        />
        <SnakePlant position={[4.1, 0.18, -8.5]} scale={0.95} potMat={travMat} />
      </group>

      {/* ================= 04. FIRST FLOOR MEZZANINE LOUNGE ================= */}
      <group position={[7.2, 4.03, -5.5]}>
        <WovenFloorMat
          position={[0, 0.005, 0]}
          size={[4.4, 3.6]}
          baseColor="#D8CEBE"
          borderColor="#49382D"
        />
        <mesh position={[0, 0.22, -0.5]} castShadow material={boucleMat}>
          <boxGeometry args={[3.1, 0.42, 1.05]} />
        </mesh>
        <mesh position={[0, 0.55, -0.92]} castShadow material={boucleMat}>
          <boxGeometry args={[3.1, 0.42, 0.2]} />
        </mesh>
        <mesh position={[0, 0.2, 0.85]} castShadow material={travMat}>
          <cylinderGeometry args={[0.58, 0.58, 0.36, 20]} />
        </mesh>
        <mesh position={[0, 0.45, -3.7]} castShadow material={walnutMat}>
          <boxGeometry args={[4.2, 0.86, 0.58]} />
        </mesh>
        <mesh position={[0, 1.62, -3.9]}>
          <boxGeometry args={[1.6, 0.92, 0.05]} />
          <meshStandardMaterial color="#101010" roughness={0.12} metalness={0.5} />
        </mesh>
        <CeilingFan
          position={[0, 3.18, 0]}
          walnutMat={walnutMat}
          champagneMat={champagneMat}
          ledGlow={ledGlow}
        />
        <MoneyPlant position={[-2.6, 0, -3.3]} scale={0.95} potMat={travMat} />
      </group>

      {/* ================= 05. SKY TERRACE & COURTYARD EXTRAS ================= */}
      <group position={[7.5, 4.02, 5.55]}>
        {[-1.8, 1.8].map((x) => (
          <group key={x} position={[x, 0, 0]}>
            <mesh position={[0, 0.24, 0]} castShadow material={boucleMat}>
              <boxGeometry args={[0.88, 0.4, 0.95]} />
            </mesh>
            <mesh position={[0, 0.52, -0.38]} castShadow material={walnutMat}>
              <boxGeometry args={[0.88, 0.32, 0.14]} />
            </mesh>
          </group>
        ))}
        <mesh position={[0, 0.2, 0]} castShadow material={travMat}>
          <cylinderGeometry args={[0.38, 0.38, 0.36, 16]} />
        </mesh>
        <SnakePlant position={[3.6, 0, -0.5]} scale={0.82} potMat={travMat} />
      </group>

      <group position={[7.5, 0.18, 13.4]}>
        {[-1.3, 1.3].map((x) => (
          <group key={x} position={[x, 0, 0]}>
            <mesh position={[0, 0.16, 0]} castShadow material={walnutMat}>
              <boxGeometry args={[0.78, 0.14, 1.95]} />
            </mesh>
            <mesh position={[0, 0.26, 0]} castShadow material={boucleMat}>
              <boxGeometry args={[0.72, 0.1, 1.85]} />
            </mesh>
          </group>
        ))}
        <mesh position={[0, 1.25, 0]} material={champagneMat}>
          <cylinderGeometry args={[0.03, 0.03, 2.45, 10]} />
        </mesh>
        <mesh position={[0, 2.45, 0]} castShadow material={plasterMat}>
          <coneGeometry args={[1.65, 0.42, 8]} />
        </mesh>
        <group position={[4.2, 0, -2.5]}>
          <mesh position={[0, 1.15, 0]} material={charcoalMat}>
            <boxGeometry args={[0.12, 2.3, 0.12]} />
          </mesh>
          <mesh position={[-0.22, 2.24, 0]} material={champagneMat}>
            <boxGeometry args={[0.45, 0.03, 0.04]} />
          </mesh>
        </group>
      </group>

      <group position={[-2.48, 1.45, 15.8]}>
        <mesh material={champagneMat}>
          <boxGeometry args={[0.28, 0.14, 0.02]} />
        </mesh>
        <mesh position={[0, -0.25, 0]} material={charcoalMat}>
          <boxGeometry args={[0.12, 0.22, 0.03]} />
        </mesh>
      </group>
    </group>
  );
}

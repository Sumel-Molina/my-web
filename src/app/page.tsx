"use client";

import {
  ScrollVelocityContainer,
  ScrollVelocityRow,
} from "@/components/magicui/scroll-based-velocity";
import { RetroGrid } from "@/components/magicui/retro-grid";
import { Meteors } from "@/components/magicui/meteors";
 import React from "react";
import TopNavigation from "@/components/top/topnavi";

import {Marquee3D} from "@/components/magicui/three";
import {MarqueeDemo} from "@/components/magicui/Demo";
import Globe from "@/components/top/ditu";
import HomePage from"@/components/yanhua";
export default function Home() {
  return (
    <>
   
    <TopNavigation/>
    <Meteors/>
    <div className="relative h-[500px] w-full overflow-hidden">
  <RetroGrid />
</div>
    <div className="relative h-[500px] w-full overflow-hidden">
       <Meteors/>
  <RetroGrid />
      <ScrollVelocityContainer className="text-4xl md:text-7xl font-bold">
  <ScrollVelocityRow baseVelocity={20} direction={1}>
    欢迎来到我的个人网站,
  </ScrollVelocityRow>
  <ScrollVelocityRow baseVelocity={20} direction={-1}>
  这是我的第一个个人网站，
  </ScrollVelocityRow>
</ScrollVelocityContainer>
</div>

<Marquee3D/>
<MarqueeDemo/>

<Globe/>
<HomePage/>
    </>      
  );
}

"use client";
import React, { useState, useRef } from "react";
import { FaPlay, FaPause, FaForward, FaBackward, FaVolumeUp } from "react-icons/fa";
import Player from "./components/Player";



export default function Home() {
  
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-800">
      <Player />
    </div>
    );
}

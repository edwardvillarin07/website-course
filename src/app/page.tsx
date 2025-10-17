"use client";

import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function Home() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("npm install -g @fission-ai/openspec@latest");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const tools = [
    { name: "Frontend Developer", pricefront: true },
    { name: "Backend Developer", priceback: true },
    { name: "Full Stack Developer", pricefull: true },
    { name: "UX Design", priceux: true },
  ];

  const tools2nd = [
    { name: "SQL", pricesql: true },
    { name: "React", pricereact: true },
    { name: "Java", pricejava: true },
    { name: "C++", pricec: true },
    { name: "Linux", pricelinux: true },
    { name: "PHP", pricephp: true },
    { name: "Cloudflare", pricecloudflare: true },
    { name: "HTML", pricehtml: true },
    { name: "CSS", pricecss: true },
    { name: "Python", pricepython: true },
    { name: "Git & Github", pricegitgithub: true },
    { name: "Computer Science", pricecomsci: true },
  ];

  const tools3rd = [
    { name: "Dark web", pricedarbweb: true },
    { name: "Credit Card Cloning", pricecreditcard: true },
    { name: "Malware Development", pricemalware: true },
    { name: "Ransomware", priceransomware: true },
    { name: "Reverse eng.", pricereverseeng: true },
    { name: "Network Hacking", pricenetworkhacking: true },
    { name: "Windows Hacking", pricewindowshacking: true },
    { name: "Demand Anything!", pricedemand: true },
  ];

  const faqs = [
    "Do you have a place to learn?",
    "Is it worth it?",
    "You will provide the laptop or pc?",
    "Why your price is too high?",
    "What's the payment method?",
    "What I need to bring?",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-zinc-950 to-zinc-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Header with gradient */}
        {/*<header className="mb-20">*/}
        {/*  <div className="flex items-center gap-3">*/}
        {/*    <div className="h-8 w-1 bg-gradient-to-b from-cyan-400 to-pink-500"></div>*/}
        {/*    <h1 className="text-2xl font-bold tracking-wider bg-gradient-to-r from-cyan-400 to-pink-500 bg-clip-text text-transparent">*/}
        {/*      E-Course*/}
        {/*    </h1>*/}
        {/*  </div>*/}
        {/*</header>*/}

        {/* Hero with animated gradient */}
        <section className="mb-24 text-center py-16 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-pink-500/10 to-purple-500/10 blur-3xl"></div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-wide mb-4 relative">
              UNMASK TUTORIALS
            {/*<span className="bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent animate-pulse">*/}

            {/*</span>*/}
          </h2>
          <p className="text-lg md:text-xl text-zinc-400 tracking-wide relative">
            TO UNLOCK YOUR POTENTIAL
          </p>
        </section>

        {/* Features Grid - Modern Cards */}
        <section className="mb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="group relative p-6 bg-gradient-to-br from-zinc-900 to-zinc-800 border border-zinc-700 rounded-lg hover:border-cyan-500 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20 hover:-translate-y-1">
              <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-500/10 rounded-bl-full blur-xl group-hover:bg-cyan-500/20 transition-all"></div>
              <h3 className="text-sm font-semibold tracking-wider text-cyan-400">Easy Programming</h3>
            </div>
            <div className="group relative p-6 bg-gradient-to-br from-zinc-900 to-zinc-800 border border-zinc-700 rounded-lg hover:border-purple-500 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20 hover:-translate-y-1">
              <div className="absolute top-0 right-0 w-20 h-20 bg-purple-500/10 rounded-bl-full blur-xl group-hover:bg-purple-500/20 transition-all"></div>
              <h3 className="text-sm font-semibold tracking-wider text-purple-400">Advance Programming</h3>
            </div>
            <div className="group relative p-6 bg-gradient-to-br from-zinc-900 to-zinc-800 border border-zinc-700 rounded-lg hover:border-orange-500 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/20 hover:-translate-y-1">
              <div className="absolute top-0 right-0 w-20 h-20 bg-orange-500/10 rounded-bl-full blur-xl group-hover:bg-orange-500/20 transition-all"></div>
              <h3 className="text-sm font-semibold tracking-wider">
                Ethical Hacking - <span className="text-orange-400 font-bold">LIMITED</span>
              </h3>
            </div>
            <div className="group relative p-6 bg-gradient-to-br from-zinc-900 to-zinc-800 border border-zinc-700 rounded-lg hover:border-red-500 transition-all duration-300 hover:shadow-lg hover:shadow-red-500/20 hover:-translate-y-1">
              <div className="absolute top-0 right-0 w-20 h-20 bg-red-500/10 rounded-bl-full blur-xl group-hover:bg-red-500/20 transition-all"></div>
              <h3 className="text-sm font-semibold tracking-wider">
                Black Hat Hacking - <span className="text-red-500 font-bold">LIMITED</span>
              </h3>
            </div>
          </div>
        </section>

        {/* Terminal Card */}
        <section className="mb-24">
          <div className="relative bg-gradient-to-br from-zinc-900 to-black border border-zinc-800 rounded-xl overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 right-0 h-8 bg-gradient-to-r from-zinc-800 to-zinc-900 border-b border-zinc-700 flex items-center px-4 gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <div className="pt-12 p-6">
              <div className="font-mono">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-red-400">root</span>
                  <span className="text-zinc-500">@</span>
                  <span className="text-cyan-400">ecourse</span>
                  <span className="text-zinc-500">:~$</span>
                  <span className="text-purple-400">whoami</span>
                </div>
                <div className="pl-4 text-lime-400 font-semibold text-lg">
                  Edward Villarin
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Card */}
        <section className="mb-24">
          <div className="bg-gradient-to-br from-zinc-900 to-zinc-800 border border-zinc-700 rounded-xl p-6 hover:border-cyan-500 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold tracking-wide text-zinc-300">For Black hat course contact at:</span>
              </div>
              <a
                href="https://github.com/edwardvillarin07"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-400 hover:text-cyan-300 transition-colors text-lg font-semibold flex items-center gap-2 group"
              >
                @edwardvillarin
                <span className="group-hover:translate-x-1 transition-transform">↗</span>
              </a>
            </div>
          </div>
        </section>

        {/* ROLE-BASED Section */}
        <section className="mb-24">
          <div className="flex items-center gap-3 mb-6">
            <h3 className="text-xl font-bold tracking-wider bg-gradient-to-r from-cyan-400 to-cyan-600 bg-clip-text text-transparent">
              ROLE-BASED
            </h3>
            <div className="flex-1 h-px bg-gradient-to-r from-cyan-500/50 to-transparent"></div>
          </div>
          <div className="bg-gradient-to-br from-zinc-900 to-zinc-800 border border-zinc-700 rounded-xl overflow-hidden">
            <div className="bg-gradient-to-r from-cyan-500/10 to-transparent border-b border-zinc-700 p-4 flex items-center gap-2">
              <span className="text-sm font-semibold tracking-wider text-cyan-400">Price list</span>
              <span className="text-xs text-cyan-600">☑</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-700/50">
              {tools.map((tool, index) => (
                <div
                  key={tool.name}
                  className="p-6 bg-zinc-900 hover:bg-zinc-800 transition-all duration-300 group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium tracking-wide group-hover:text-cyan-400 transition-colors">{tool.name}</span>
                    {tool.pricefront && (
                      <span className="text-sm font-bold text-lime-400">₱100.00/hr</span>
                    )}
                    {tool.priceback && (
                      <span className="text-sm font-bold text-lime-400">₱100.00/hr</span>
                    )}
                    {tool.pricefull && (
                      <span className="text-sm font-bold text-lime-400">₱100.00/hr</span>
                    )}
                    {tool.priceux && (
                      <span className="text-sm font-bold text-lime-400">₱100.00/hr</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLED BASED Section */}
        <section className="mb-24">
          <div className="flex items-center gap-3 mb-6">
            <h3 className="text-xl font-bold tracking-wider bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
              SKILLED BASED
            </h3>
            <div className="flex-1 h-px bg-gradient-to-r from-purple-500/50 to-transparent"></div>
          </div>
          <div className="bg-gradient-to-br from-zinc-900 to-zinc-800 border border-zinc-700 rounded-xl overflow-hidden">
            <div className="bg-gradient-to-r from-purple-500/10 to-transparent border-b border-zinc-700 p-4 flex items-center gap-2">
              <span className="text-sm font-semibold tracking-wider text-purple-400">Price list</span>
              <span className="text-xs text-purple-600">☑</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-700/50">
              {tools2nd.map((tool, index) => (
                <div
                  key={tool.name}
                  className="p-6 bg-zinc-900 hover:bg-zinc-800 transition-all duration-300 group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium tracking-wide group-hover:text-purple-400 transition-colors">{tool.name}</span>
                    <span className="text-sm font-bold text-lime-400">₱100.00/hr</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BLACK HAT HACKING Section */}
        <section className="mb-24">
          <div className="flex items-center gap-3 mb-6">
            <h3 className="text-xl font-bold tracking-wider bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
              BLACK HAT HACKING
            </h3>
            <div className="flex-1 h-px bg-gradient-to-r from-red-500/50 to-transparent"></div>
          </div>
          <div className="bg-gradient-to-br from-zinc-900 to-zinc-800 border border-red-900/50 rounded-xl overflow-hidden shadow-lg shadow-red-500/10">
            <div className="bg-gradient-to-r from-red-500/10 to-transparent border-b border-red-900/50 p-4 flex items-center gap-2">
              <span className="text-sm font-semibold tracking-wider text-red-400">Price list</span>
              <span className="text-xs text-red-600">☑</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-700/50">
              {tools3rd.map((tool, index) => (
                <div
                  key={tool.name}
                  className="p-6 bg-zinc-900 hover:bg-zinc-800 transition-all duration-300 group relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-16 h-16 bg-red-500/5 rounded-full blur-xl group-hover:bg-red-500/10 transition-all"></div>
                  <div className="flex items-center justify-between relative">
                    <span className="text-sm font-medium tracking-wide group-hover:text-red-400 transition-colors">{tool.name}</span>
                    {tool.pricedarbweb && (
                      <span className="text-sm font-bold text-lime-400">₱100.00/hr</span>
                    )}
                    {tool.pricecreditcard && (
                      <span className="text-sm font-bold text-lime-400">₱300.00/hr</span>
                    )}
                    {tool.pricemalware && (
                      <span className="text-sm font-bold text-lime-400">₱350.00/hr</span>
                    )}
                    {tool.priceransomware && (
                      <span className="text-sm font-bold text-lime-400">₱350.00/hr</span>
                    )}
                    {tool.pricereverseeng && (
                      <span className="text-sm font-bold text-lime-400">₱200.00/hr</span>
                    )}
                    {tool.pricenetworkhacking && (
                      <span className="text-sm font-bold text-lime-400">₱200.00/hr</span>
                    )}
                    {tool.pricewindowshacking && (
                      <span className="text-sm font-bold text-lime-400">₱200.00/hr</span>
                    )}
                    {tool.pricedemand && (
                      <span className="text-sm font-bold text-lime-400">₱350.00/hr</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

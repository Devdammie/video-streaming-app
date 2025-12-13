import React from "react";
import TopBar from "../components/TopBar";
import ProfileHeader from "../components/ProfileHeader";
import ProfileStats from "../components/ProfileStats";
import Tabs from "../components/Tabs";
import VideoGrid from "../components/VideoGrid";

const videos = [
  {
    title: "How to Build a React App in 10 Minutes",
    views: "10.2k views",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBXvriwYoia2-uP8V6zjcRXUlNKiQqZVX-QoNTXjeX5AvnynuXSGt69ahRcsM_B_oG1bib8eVGDUjzj3o4JJJ0aJ_tdCkkTbNekIG0qDPtPIcUGrTM3hilPMQXzTAMvwlOjQYKxjt76T0ZQD4LT3kTEeK8JYM3LD_hxWf4CSbHWQL29nV90HLLrQZv8ZebwmdQPcwHmDnv8As0a5d1xxHVOL_wQ8pc5ra2PPhIbcX0qyhMZe-oPnB1vURNt_tRu3dI8pH-4XXl2aw",
  },
  {
    title: "Tailwind CSS Crash Course for Beginners",
    views: "8.1k views",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAyKks6afqKebM9BWZku8kEMNSHEMs6dtaLKXKdftwx0LWQfRON4XW4cExS4U8d-XF15pIQiSe76b0PTW5FkGOkkW5JphC0uGQP-L1SxqKnOzVPZitXty2QL7psBChFkzeVWyamKdQVbFUoReZFkjyzxxlEKngKB-Jd38wCoYCkI2SrcwoXZOywXNd2MXtX4NoGwtdvuxIfNmmQ1-MmOIcsdb-dEqzOcrNTmh21WZSmrTh--uAHrOZs26zlP-jsld84l7dMqFdPAQ",
  },
  {
    title: "My Hackathon Winning Project Explained",
    views: "22.5k views",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBHjU_omEsfSsz0O4sBMaovy34hh2YKc-s-sXQdXHcSIa_jrl3WDXLfS0tTzWU5DNi7Btmm2bbHLHi0Qu0LhsI3YT55kwMJLhg89mzToxwXpPczCusCF3ZThDk7VgZDZAXHYk_wDzjaND71cAyBnM_KYkCmd24-vUhq8P5nK8ge5W1m6dV02_UHPzTzKxzQK6hoUt4bY63BOOYoP3O7OeQvLWrKe4EoXGAiRJEA6H7WrHJ7l_royi7HqmcvOygdGXFjPmHMX2Ouew",
  },
];

export default function Profile() {
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark font-display">
      <TopBar />

      <ProfileHeader />

      <ProfileStats />

      <Tabs />

      <VideoGrid videos={videos} />
    </div>
  );
}

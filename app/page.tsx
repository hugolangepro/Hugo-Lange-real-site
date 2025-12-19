"use client";

import React from 'react'
import ReactPlayer from 'react-player'


export default function HomePage() {
  const videos = [
    {
      title: "if not now, when ?",
      description: "Ecriture, réalisation, co-composition",
      url: "https://www.youtube.com/watch?v=SL5EPjoZ8ZI",
    },
    {
      title: "Feu d'hiver",
      description: "Ecriture, réalisation",
      url: "https://www.youtube.com/watch?v=kVCZ2_vpTo4",
    },
    {
      title: "Terminus",
      description: "Ecriture, réalisation",
      url: "https://www.youtube.com/watch?v=qJq-tS2wkIA",
    },
  ];

  return (
    <div className="space-y-12">
      <div className="grid gap-15">
        {videos.map((video, idx) => (
          <div key={idx} className="space-y-3">
            <h3 className="text-3xl font-semibold">{video.title}</h3>
            <p className="max-w-xl">{video.description}</p>
            <div className="w-full rounded-xl overflow-hidden aspect-video">
              <ReactPlayer src={video.url} height="100%" width="100%" controls />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

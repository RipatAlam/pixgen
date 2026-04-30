import { Separator } from "@heroui/react";
import Image from "next/image";
import React from "react";
import { BiDownload } from "react-icons/bi";
import { FaHeart } from "react-icons/fa";

const PhotoDetailsPage = async ({ params }) => {
    const { id } = await params;
    //console.log(id, "photo id")

    const res = await fetch('https://pixgen-seven.vercel.app/data.json')
    const photos = await res.json()
    //console.log(photos, "all photos")

    const photo = photos.find(p => p.id == id);
    //console.log(photo, "photo details")
    
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold my-5">Photo Details</h1>
      <Image
        src={photo.imageUrl}
        alt={photo.title}
        width={500}
        height={500}
        className="object-cover h-auto w-auto rounded-2xl" />
        <h1 className="text-2xl font-bold my-5">{photo.title}</h1>
        <p className="my-5">{photo.prompt}</p>
        <div className="flex gap-4">
        <div className="flex items-center gap-2">
          <p>
            <FaHeart />{" "}
          </p>
          <p>{photo.likes}</p>
        </div>

        <Separator orientation="vertical" />

        <div className="flex items-center gap-2">
          <p>
            <BiDownload />{" "}
          </p>
          <p>{photo.downloads}</p>
        </div>
      </div>
    </div>
  );
};

export default PhotoDetailsPage;

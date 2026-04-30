import { Card, Chip, Separator } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { BiDownload } from "react-icons/bi";
import { FaHeart } from "react-icons/fa";

const PhotoCard = ({ photo }) => {
  //console.log(photo);
  return (
    <Card className="border rounded-xl">
      <div className="relative w-full aspect-square">
        <Image
          className="rounded-xl object-cover"
          src={photo.imageUrl}
          alt="photo.id"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          fill
        />
        <Chip size="sm" className="absolute top-2 left-2">
          {photo.category}
        </Chip>
      </div>

      <div>
        <h2 className="font-medium">{photo.title}</h2>
      </div>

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
      <Link href={`/all-photos/${photo.id}`}>
        <button
          variant="outline"
          className={"w-full border rounded-2xl font-semibold"}
        >
          View
        </button>
      </Link>
    </Card>
  );
};

export default PhotoCard;

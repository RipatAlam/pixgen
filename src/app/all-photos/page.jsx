import PhotoCard from '@/components/PhotoCard';
import React from 'react';

const AllPhotosPage = async () => {

    const res = await fetch('https://pixgen-seven.vercel.app/data.json')
    const photos = await res.json()
    //console.log(photos, "all photos")
    return (
        <div>
            <h1 className="text-2xl font-bold my-5">All Photos</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {
                    photos.map((photo) => <PhotoCard key={photo.id} photo={photo} />)
                }
            </div>
        </div>
    );
};

export default AllPhotosPage;
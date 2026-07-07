"use client";

import {
  PhotoProvider,
  PhotoView,
} from "react-photo-view";

import Masonry from "react-masonry-css";

import "react-photo-view/dist/react-photo-view.css";


export default function PhotoViewer({
  photos,
}: {
  photos: string[];
}) {


  const breakpointColumns = {
    default: 4,
    1280: 3,
    768: 2,
    500: 1,
  };


  return (

    <PhotoProvider>


      <Masonry
        breakpointCols={breakpointColumns}
        className="flex gap-6"
        columnClassName="flex flex-col gap-6"
      >


        {
          photos.map((photo,index)=>(

            <div
              key={index}
              className="relative group"
            >


              <PhotoView src={photo}>


                <img
                  src={photo}
                  alt={`Photo ${index+1}`}
                  className="
                    w-full
                    cursor-pointer
                    rounded-3xl
                    object-cover
                    shadow
                    transition
                    hover:scale-[1.02]
                  "
                />


              </PhotoView>



              <a
                href={photo}
                download
                target="_blank"
                className="
                  absolute
                  bottom-4
                  right-4
                  rounded-full
                  bg-black/70
                  px-4
                  py-2
                  text-sm
                  text-white
                  opacity-0
                  transition
                  group-hover:opacity-100
                "
              >

                Download

              </a>



            </div>


          ))
        }


      </Masonry>


    </PhotoProvider>

  );

}
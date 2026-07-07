
export const dynamic = "force-dynamic";
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { supabase } from "@/lib/supabase";


type Photo = {
  id: string;
  image_url: string;
  filename: string;
};



export default function AdminGalleryPage() {


  const params = useParams();

  const galleryId = params.id as string;


  const [title, setTitle] = useState("");

  const [photos, setPhotos] = useState<Photo[]>([]);

  const [files, setFiles] = useState<File[]>([]);

  const [message, setMessage] = useState("");




  async function loadGallery(){


    const {
      data: gallery
    } = await supabase
      .from("galleries")
      .select("title")
      .eq(
        "id",
        galleryId
      )
      .single();



    if(gallery){

      setTitle(
        gallery.title
      );

    }




    const {
      data: photoData
    } = await supabase
      .from("photos")
      .select("*")
      .eq(
        "gallery_id",
        galleryId
      )
      .order(
        "created_at",
        {
          ascending:false
        }
      );



    setPhotos(
      photoData || []
    );


  }





  useEffect(()=>{

    loadGallery();

  },[]);







  async function uploadPhotos(){


    if(files.length === 0){

      setMessage(
        "Select photos first"
      );

      return;

    }




    for(const file of files){



      const filename =
        `${Date.now()}-${file.name}`;



      const {
        error
      } =
      await supabase.storage
      .from("gallery-images")
      .upload(
        filename,
        file
      );



      if(error){

        console.log(error);
        continue;

      }




      const {
        data
      } =
      supabase.storage
      .from("gallery-images")
      .getPublicUrl(
        filename
      );





      await supabase
      .from("photos")
      .insert({

        gallery_id:
        galleryId,

        image_url:
        data.publicUrl,

        filename

      });



    }




    setMessage(
      "Photos uploaded!"
    );


    setFiles([]);

    loadGallery();


  }







  async function deletePhoto(photo:Photo){



    await supabase
    .from("photos")
    .delete()
    .eq(
      "id",
      photo.id
    );



    loadGallery();


  }






  return (

    <main className="min-h-screen bg-slate-100 p-8">


      <h1 className="text-4xl font-bold">
        {title}
      </h1>



      <section className="
        mt-8
        max-w-xl
        rounded-3xl
        bg-white
        p-8
        shadow
      ">


        <h2 className="text-2xl font-bold">
          Upload Photos
        </h2>



        <input

          className="mt-5"

          type="file"

          multiple

          accept="image/*"

          onChange={(e)=>{

            if(e.target.files){

              setFiles(
                Array.from(
                  e.target.files
                )
              );

            }

          }}

        />



        <button

          onClick={uploadPhotos}

          className="
            mt-5
            rounded-xl
            bg-gray-900
            px-6
            py-3
            text-white
          "

        >

          Upload

        </button>



        {
          message &&
          <p className="mt-4 text-gray-500">
            {message}
          </p>
        }


      </section>





      <section className="mt-10">


        <h2 className="text-2xl font-bold">
          Photos ({photos.length})
        </h2>



        <div className="
          mt-5
          grid
          gap-5
          sm:grid-cols-2
          md:grid-cols-4
        ">


          {
            photos.map((photo)=>(


              <div
                key={photo.id}
                className="
                  rounded-2xl
                  bg-white
                  p-3
                  shadow
                "
              >


                <img

                  src={photo.image_url}

                  className="
                    h-40
                    w-full
                    rounded-xl
                    object-cover
                  "

                />



                <button

                  onClick={()=>
                    deletePhoto(photo)
                  }

                  className="
                    mt-3
                    w-full
                    rounded-lg
                    bg-red-600
                    py-2
                    text-white
                  "

                >

                  Delete

                </button>


              </div>


            ))
          }



        </div>


      </section>


    </main>

  );

}
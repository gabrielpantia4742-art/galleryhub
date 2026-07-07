"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";


type Gallery = {
  id: string;
  title: string;
};



export default function UploadPage() {


  const [galleries, setGalleries] = useState<Gallery[]>([]);
  const [selectedGallery, setSelectedGallery] = useState("");

  const [files, setFiles] = useState<File[]>([]);

  const [message, setMessage] = useState("");



  useEffect(() => {

    async function loadGalleries(){

      const { data } = await supabase
        .from("galleries")
        .select("id,title")
        .order("created_at");


      if(data){
        setGalleries(data);
      }

    }


    loadGalleries();

  },[]);




  async function uploadPhotos(){


    if(!selectedGallery){
      setMessage("Select gallery first");
      return;
    }


    if(files.length === 0){
      setMessage("Select photos first");
      return;
    }



    for(const file of files){


      const filename =
        `${Date.now()}-${file.name}`;



      const {
        error: uploadError
      } = await supabase.storage
        .from("gallery-images")
        .upload(
          filename,
          file
        );



      if(uploadError){

        console.log(uploadError);
        continue;

      }




      const {
        data: publicUrl
      } =
      supabase.storage
        .from("gallery-images")
        .getPublicUrl(filename);



      await supabase
        .from("photos")
        .insert({

          gallery_id:selectedGallery,

          image_url:
          publicUrl.publicUrl,

          filename

        });



    }



    setMessage("Photos uploaded successfully!");

    setFiles([]);

  }





  return (

    <main className="min-h-screen bg-slate-100 p-10">


      <div className="mx-auto max-w-xl rounded-3xl bg-white p-8 shadow">


        <h1 className="text-3xl font-bold">
          Upload Photos
        </h1>



        <div className="mt-8 space-y-5">



          <select

            className="w-full rounded-xl border p-3"

            value={selectedGallery}

            onChange={(e)=>
              setSelectedGallery(e.target.value)
            }

          >

            <option value="">
              Select Gallery
            </option>


            {
              galleries.map((gallery)=>(

                <option
                  key={gallery.id}
                  value={gallery.id}
                >

                  {gallery.title}

                </option>

              ))
            }


          </select>





          <input

            type="file"

            multiple

            accept="image/*"

            onChange={(e)=>{

              if(e.target.files){

                setFiles(
                  Array.from(e.target.files)
                );

              }

            }}

          />





          <button

            onClick={uploadPhotos}

            className="
              w-full
              rounded-xl
              bg-gray-900
              py-3
              text-white
            "

          >

            Upload Photos

          </button>



          {
            message &&
            <p className="text-center text-gray-600">
              {message}
            </p>
          }



        </div>


      </div>


    </main>

  );

}
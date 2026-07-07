"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";


type Gallery = {
  id: string;
  title: string;
  slug: string;
  cover_image: string;
};



export default function AdminPage() {


  const [galleries, setGalleries] = useState<Gallery[]>([]);


  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [cover, setCover] = useState("");

  const [message, setMessage] = useState("");




  async function loadGalleries(){


    const {
      data,
      error
    } = await supabase
      .from("galleries")
      .select("*")
      .order(
        "created_at",
        {
          ascending:false
        }
      );


    if(error){

      console.log(error);
      return;

    }


    setGalleries(data || []);

  }





  useEffect(()=>{

    loadGalleries();

  },[]);






  async function createGallery(){


    if(!title || !slug){

      setMessage(
        "Title and slug are required"
      );

      return;

    }



    const {
      error
    } = await supabase
      .from("galleries")
      .insert({

        title,
        slug,
        cover_image:cover

      });



    if(error){

      setMessage(error.message);
      return;

    }



    setMessage(
      "Gallery created!"
    );


    setTitle("");
    setSlug("");
    setCover("");


    loadGalleries();


  }






  async function deleteGallery(id:string){


    const confirmDelete =
      confirm(
        "Delete this gallery?"
      );


    if(!confirmDelete)
      return;



    const {
      error
    } = await supabase
      .from("galleries")
      .delete()
      .eq(
        "id",
        id
      );



    if(error){

      alert(error.message);
      return;

    }



    loadGalleries();


  }





  return (

    <main className="min-h-screen bg-slate-100 p-8">


      <h1 className="text-4xl font-bold text-gray-900">
        Gallery Admin
      </h1>





      {/* CREATE GALLERY */}

      <section className="
        mt-8
        max-w-xl
        rounded-3xl
        bg-white
        p-8
        shadow
      ">


        <h2 className="text-2xl font-bold">
          Create New Album
        </h2>



        <div className="mt-5 space-y-4">


          <input
            className="w-full rounded-xl border p-3"
            placeholder="Album Title"
            value={title}
            onChange={
              e=>setTitle(e.target.value)
            }
          />



          <input
            className="w-full rounded-xl border p-3"
            placeholder="album-slug"
            value={slug}
            onChange={
              e=>setSlug(e.target.value)
            }
          />



          <input
            className="w-full rounded-xl border p-3"
            placeholder="Cover Image URL"
            value={cover}
            onChange={
              e=>setCover(e.target.value)
            }
          />



          <button

            onClick={createGallery}

            className="
              w-full
              rounded-xl
              bg-gray-900
              py-3
              text-white
            "

          >

            Create Album

          </button>



          {
            message &&
            <p className="text-center text-gray-500">
              {message}
            </p>
          }


        </div>


      </section>





      {/* ALBUM LIST */}


      <section className="mt-10">


        <h2 className="text-2xl font-bold">
          Existing Albums
        </h2>




        <div className="
          mt-5
          grid
          gap-6
          md:grid-cols-3
        ">


          {
            galleries.map((gallery)=>(


              <div
                key={gallery.id}
                className="
                  rounded-3xl
                  bg-white
                  p-5
                  shadow
                "
              >


                <img

                  src={
                    gallery.cover_image ||
                    "https://placehold.co/600x400"
                  }

                  className="
                    h-40
                    w-full
                    rounded-2xl
                    object-cover
                  "

                />



                <h3 className="mt-4 text-xl font-bold">
                  {gallery.title}
                </h3>



                <p className="text-gray-500">
                  /gallery/{gallery.slug}
                </p>




                <div className="mt-4 flex gap-3">



                  <a

                    href={`/admin/gallery/${gallery.id}`}

                    className="
                      rounded-xl
                      bg-blue-600
                      px-4
                      py-2
                      text-white
                    "

                  >

                    Manage Photos

                  </a>




                  <button

                    onClick={()=>
                      deleteGallery(
                        gallery.id
                      )
                    }

                    className="
                      rounded-xl
                      bg-red-600
                      px-4
                      py-2
                      text-white
                    "

                  >

                    Delete

                  </button>



                </div>



              </div>


            ))
          }



        </div>



      </section>



    </main>

  );

}
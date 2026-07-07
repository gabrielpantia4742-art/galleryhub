import { supabase } from "@/lib/supabase";
import PhotoViewer from "@/components/PhotoViewer";


export const dynamic = "force-dynamic";
export const revalidate = 0;



export default async function GalleryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {


  const { slug } = await params;



  const cleanSlug = slug
    .toLowerCase()
    .trim();




  // Get gallery from Supabase
  const {
    data: gallery,
    error: galleryError,
  } = await supabase
    .from("galleries")
    .select("*")
    .eq(
      "slug",
      cleanSlug
    )
    .maybeSingle();




  console.log(
    "SLUG:",
    cleanSlug
  );


  console.log(
    "GALLERY:",
    gallery
  );


  console.log(
    "ERROR:",
    galleryError
  );





  if (!gallery) {

    return (

      <main className="flex min-h-screen items-center justify-center">


        <div className="text-center">


          <h1 className="text-3xl font-bold">
            Gallery Not Found
          </h1>


          <p className="mt-3 text-gray-500">
            {cleanSlug}
          </p>


        </div>


      </main>

    );

  }






  // Get photos
  const {
    data: photos,
  } = await supabase
    .from("photos")
    .select("*")
    .eq(
      "gallery_id",
      gallery.id
    )
    .order(
      "created_at",
      {
        ascending:false
      }
    );





  const imageList =
    photos?.map(
      (photo)=>
        photo.image_url
    ) || [];







  return (

    <main className="min-h-screen bg-slate-50">



      <header className="bg-white px-8 py-10 shadow-sm">


        <h1 className="text-4xl font-bold text-gray-900">

          {gallery.title}

        </h1>



        <p className="mt-2 text-gray-500">

          {imageList.length} Photos

        </p>


      </header>






      <section className="p-8">


        {
          imageList.length > 0 ? (


            <PhotoViewer
              photos={imageList}
            />


          ) : (


            <div className="
              flex
              h-64
              items-center
              justify-center
              rounded-3xl
              bg-white
              shadow
            ">


              <p className="text-gray-500">

                No photos uploaded yet.

              </p>


            </div>


          )

        }


      </section>



    </main>

  );


}
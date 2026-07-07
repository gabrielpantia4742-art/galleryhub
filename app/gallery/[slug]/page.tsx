import { supabase } from "@/lib/supabase";
import PhotoViewer from "@/components/PhotoViewer";


export default async function GalleryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {


  const { slug } = await params;



  // Get gallery
  const {
    data: gallery,
    error: galleryError,
  } = await supabase
    .from("galleries")
    .select("*")
    .eq("slug", slug)
    .single();



  if (galleryError || !gallery) {

    return (
      <main className="flex min-h-screen items-center justify-center">

        <h1 className="text-3xl font-bold">
          Gallery Not Found
        </h1>

      </main>
    );

  }



  // Get photos
  const {
    data: photos,
    error: photosError,
  } = await supabase
    .from("photos")
    .select("*")
    .eq("gallery_id", gallery.id)
    .order("created_at", {
      ascending: false,
    });



  if (photosError) {
    console.log(photosError);
  }



  const imageList =
    photos?.map((photo) => photo.image_url) || [];



  return (

    <main className="min-h-screen bg-slate-50">


      {/* Header */}
      <header className="bg-white px-8 py-10 shadow-sm">


        <h1 className="text-4xl font-bold text-gray-900">
          {gallery.title}
        </h1>


        <p className="mt-2 text-gray-500">
          {imageList.length} Photos
        </p>


      </header>




      {/* Gallery */}

      <section className="p-8">


        {imageList.length > 0 ? (

          <PhotoViewer
            photos={imageList}
          />


        ) : (

          <div className="flex h-64 items-center justify-center rounded-3xl bg-white shadow">

            <p className="text-gray-500">
              No photos uploaded yet.
            </p>

          </div>

        )}



      </section>


    </main>

  );
}
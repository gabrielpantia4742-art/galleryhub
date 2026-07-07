import { supabase } from "@/lib/supabase";
import { unstable_noStore as noStore } from "next/cache";


export default async function Home() {

  noStore();


  const {
    data: galleries,
    error,
  } = await supabase
    .from("galleries")
    .select("*");


  console.log("SUPABASE DATA:", galleries);
  console.log("SUPABASE ERROR:", error);



  return (
    <main className="min-h-screen bg-slate-50">


      <nav className="flex items-center justify-between bg-white px-8 py-6 shadow-sm">

        <h1 className="text-2xl font-bold text-gray-900">
          GalleryHub
        </h1>

        <button className="rounded-full bg-gray-900 px-5 py-2 text-white">
          Client Login
        </button>

      </nav>



      <section className="px-8 py-16 text-center">

        <h2 className="text-5xl font-bold text-gray-900">
          Your Memories, Beautifully Organized
        </h2>

        <p className="mt-4 text-gray-600">
          View and download your photos anytime.
        </p>

      </section>



      <section className="grid gap-8 px-8 pb-16 sm:grid-cols-2 lg:grid-cols-3">


        {galleries?.map((gallery) => (

          <a
            key={gallery.id}
            href={`/gallery/${gallery.slug}`}
            className="
              overflow-hidden
              rounded-3xl
              bg-white
              shadow-md
              transition
              hover:-translate-y-1
              hover:shadow-xl
            "
          >

            <img
              src={
                gallery.cover_image ||
                "https://placehold.co/600x400"
              }
              alt={gallery.title}
              className="
                h-64
                w-full
                object-cover
              "
            />


            <div className="p-6">

              <h3 className="text-xl font-semibold">
                {gallery.title}
              </h3>


              <p className="mt-2 text-gray-500">
                Open Gallery
              </p>


            </div>


          </a>

        ))}


      </section>


    </main>
  );
}
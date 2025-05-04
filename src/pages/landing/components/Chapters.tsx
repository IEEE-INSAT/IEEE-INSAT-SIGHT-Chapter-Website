import cs from '@/assets/cs.png';
import ras from '@/assets/ras.png';
import embs from '@/assets/embs.png';
import wie from '@/assets/wie.png';
import pes from '@/assets/pes.png';
import pels from '@/assets/pels.png';
import ias from '@/assets/ias.png';
import sight from '@/assets/sight.png';

function ChapterItem(props: { img?: string }) {
  return (
    <div className="p-6 md:p-10 bg-gray-100 rounded-lg dark:bg-slate-800 flex items-center justify-center">
      <img
        className="dark:brightness-0 dark:invert max-h-16 hover:invert-0 hover:brightness-100 transition-all"
        src={props.img}
        alt={'chapter logo'}
      />
    </div>
  );
}

export default function Chapters() {
  return (
    <>
      {/* Clients */}
      <div className="max-w-[70rem] px-4 py-10 sm:px-6 lg:px-8 lg:py-14 mx-auto">
        {/* Title */}
        <div className="sm:w-1/2 xl:w-1/3 mx-auto text-center mb-6 md:mb-12">
          <h2 className="text-xl font-semibold md:text-2xl md:leading-tight text-gray-800 dark:text-gray-200">
            Find communities that share your interests.
          </h2>
        </div>
        {/* End Title */}
        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 lg:gap-6">
          {[cs, ras, embs, wie, pes, pels, ias, sight].map((src, index) => (
            <ChapterItem key={index} img={src} />
          ))}
        </div>
        {/* End Grid */}
      </div>
      {/* End Clients */}
    </>
  );
}

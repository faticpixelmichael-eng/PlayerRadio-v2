import RadioPlayer from '@/components/radio-player'

export default function Home() {
  return (
    <div className="min-h-[60vh] flex items-start justify-center">
      <div className="w-full sm:w-11/12 lg:w-3/4">
        <section className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">Bem-vindo ao PlayerHlive</h1>
          <p className="text-neutral-600 dark:text-neutral-300 mb-4">Ouça transmissões ao vivo, veja playlists e controle a reprodução com um player moderno e responsivo.</p>
        </section>

        <section className="bg-white dark:bg-neutral-800 rounded-2xl p-6 shadow-lg">
          <RadioPlayer />
        </section>
      </div>
    </div>
  )
}

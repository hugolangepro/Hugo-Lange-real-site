export default function ContactPage() {
  return (
    <div className="space-y-12 text-center">
      <img
        src="/photo_hugo_lange.jpg" // place l'image dans /public/moi.jpg
        className="w-50 h-50 object-cover rounded-full mx-auto shadow-lg"
        alt="Photo de moi"
      />

      <p className="max-w-xl mx-auto opacity-80 leading-relaxed">
        Auteur et Réalisateur de court-métrage
      </p>

      <a
        href="hugo.lange@orange.fr"
        className="inline-block text-lg font-semibold underline hover:opacity-70"
      >
        hugo.lange@orange.fr
      </a>
    </div>
  );
}
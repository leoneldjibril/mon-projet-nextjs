import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Lightbulb,Target,Globe,Layers,ChevronsLeftRight,Database,Users,ChartNoAxesColumn,ExternalLink,Mail,Phone,MapPin,Send } from "lucide-react";
export default function Page() {
  return (
    <div className="">
    <header className="flex justify-between items-center px-50 py-4  text-black fixed top-0 left-0 w-full bg-white shadow z-50 ">
      <div>
    <Link href="" className="font-black text-black">ZOLDICK</Link>
      </div>
      <div>
    <ul className="flex space-x-4 font-extrabold text-gray-500 ">
      <li className=" hover:text-cyan-500 transition"><Link href="">Accuiel</Link></li>
      <li className=" hover:text-cyan-500 transition"><Link href=""> A propos</Link></li>
      <li className=" hover:text-cyan-500 transition"><Link href="">Services</Link></li>
      <li className=" hover:text-cyan-500 transition"><Link href="">Portfolio</Link></li>
      <li className=" hover:text-cyan-500 transition"><Link href="">Contact</Link></li>
      <li className=" hover:text-cyan-500 transition"><Link href="">Boutique</Link></li>
    </ul>
      </div>
      <div className="space-x-4">
<button><Link href="">..</Link></button>
<button className="px-4 py-2 bg-cyan-500 text-white rounded-3xl hover:bg-cyan-700 transition font-bold  "><Link href="">Demander un devis</Link></button>
      </div>
    </header>
    <main className="py-20 bg-white">
      <div className="">
        <h1 className="text-center font-black text-6xl py-8"><span className="text-cyan-500">Innovation Digitale</span><br /> <span className="text-black ">pour votre entreprise</span></h1>
        <p className="text-center text-gray-500 text-2xl px-120">Zoldick Entreprise transforme votre présence digitale avec des solutions sur mesure en création web, marketing digital et automatisation. Nous sommes votre partenaire pour l'innovation en Afrique.</p>
      </div>
      <div className="text-center space-x-5 py-15">
        <button  className="bg-cyan-500 font-bold text-1xl py-4 px-8 C hover:bg-cyan-600 transition rounded-3xl "><Link href="">Commencer<ArrowRight className="inline " /></Link></button>
        <button><Link href="" className="text-1xl border-2 rounded-3xl text-cyan-500 font-bold py-4 px-8 hover:bg-cyan-500 hover:text-white ">Nos services</Link></button>
      </div>
      /*A propos de zoldick*/
      <div className="bg-gray-100 py-20">
        <h1 className="text-black text-center text-4xl py-10 font-extrabold ">À propos de Zoldick</h1>
        <div className="p4 border-2 bg-cyan-500"></div> 
      <div className="px-25 py-5">
        <h2 className="text-black  font-extrabold text-2xl py-6"><Target className="inline text-cyan-500 "/>Notre Vision</h2>
        <p className= "text-gray-500 text-2xl">Devenir le leader de l'innovation digitale en Afrique en offrant des solutions technologiques adaptées aux besoins locaux et internationaux. Nous croyons en un avenir où chaque entreprise africaine peut prospérer grâce au digital.</p>
      </div> 
      <div className="px-25">
        <h2  className="text-black  font-extrabold text-2xl py-6"><Lightbulb className="inline text-cyan-500" />Notre Mission</h2>
        <p  className="text-gray-500 text-2xl">Accompagner les entreprises dans leur transformation digitale grâce à des services complets allant de la création web à l'automatisation des processus. Nous sommes votre partenaire de confiance pour naviguer dans l'ère numérique.</p>
      </div>
      <div className="text-black py-10 px-50 text-center  flex justify-between ">
        <div>
          <h1 className="text-4xl font-black text-cyan-500">50+</h1>
          <p className="text-gray-500">Clients satisfaits</p>
        </div>
        <div>
          <h1 className="text-4xl font-black text-cyan-500">100+</h1>
          <p className="text-gray-500">Projets réalisés</p>
        </div>
        <div>
          <h1 className="text-4xl font-black text-cyan-500">5+</h1>
          <p className="text-gray-500">Pays desservis</p>
        </div>
      </div>
      <div>
        <Image 
        src="/image.jpg"
        alt="personnes"
        width={1100}
        height={900}
        className="text-center rounded-3xl ms-50"
      />
      </div>
      </div>
/*nos service*/
      <div>
        <div>
          <h1 className="text-black text-center text-4xl py-15 font-extrabold ">Nos Services</h1>
          <p className="text-center text-gray-500 text-2xl px-120">Nous offrons une gamme complète de services digitaux pour répondre à tous vos besoins en ligne et propulser votre entreprise vers le succès.</p>
        </div>
        <div className="text-black grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-15 px-20">
        <div className="bg-white rounded-2xl p-6 shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:scale-[1.02] cursor-pointer p-8 space-y-4">
          <Globe className="text-cyan-500  " />
          <h1 className="text-2xl font-bold">Création de Sites Web</h1>
          <p className="font-semibold text-gray-500">Sites vitrines dynamiques et optimisés, solutions e-commerce robustes et applications web/mobile sur mesure adaptées à vos besoins spécifiques.</p>
          <button className="text-cyan-500 font-bold"><Link href="">En savoir plus<ArrowRight className="inline " /></Link></button>
        </div>
         <div className="bg-white rounded-2xl p-6 shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:scale-[1.02] cursor-pointer p-8 space-y-4">
          <Layers className="text-cyan-500  " />
          <h1 className="text-2xl font-bold">Marketing Digital</h1>
          <p className="font-semibold text-gray-500">Conception visuelle percutante, gestion stratégique des réseaux sociaux et développement de contenus engageants pour maximiser votre impact en ligne.</p>
          <button className="text-cyan-500 font-bold"><Link href="">En savoir plus<ArrowRight className="inline " /></Link></button>
        </div>
         <div className="bg-white rounded-2xl p-6 shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:scale-[1.02] cursor-pointer p-8 space-y-4">
          <ChevronsLeftRight className="text-cyan-500  " />
          <h1 className="text-2xl font-bold">Solutions No-Code</h1>
          <p className="font-semibold text-gray-500">Mise en place de chatbots intelligents et développement d'applications simplifiées sans codage pour accélérer votre transformation digitale.</p>
          <button className="text-cyan-500 font-bold"><Link href="">En savoir plus<ArrowRight className="inline " /></Link></button>
        </div>
        </div>

        <div className="text-black grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-20">
         <div className="bg-white rounded-2xl p-6 shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:scale-[1.02] cursor-pointer p-8 space-y-4">
          <Database className="text-cyan-500  " />
          <h1 className="text-2xl font-bold">ERP/CRM Sur Mesure</h1>
          <p className="font-semibold text-gray-500">Solutions d'automatisation et outils de gestion adaptés à vos processus métiers pour optimiser votre productivité et efficacité opérationnelle.</p>
          <button className="text-cyan-500 font-bold"><Link href="">En savoir plus<ArrowRight className="inline " /></Link></button>
        </div>
         <div className="bg-white rounded-2xl p-6 shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:scale-[1.02] cursor-pointer p-8 space-y-4">
          <Users className="text-cyan-500  " />
          <h1 className="text-2xl font-bold">Formation Digitale</h1>
          <p className="font-semibold text-gray-500">nitiation au développement web et sensibilisation aux outils digitaux essentiels avec des ateliers pratiques et un coaching personnalisé</p>
          <button className="text-cyan-500 font-bold"><Link href="">En savoir plus<ArrowRight className="inline " /></Link></button>
        </div>
         <div className="bg-white rounded-2xl p-6 shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:scale-[1.02] cursor-pointer p-8 space-y-4">
          <ChartNoAxesColumn className="text-cyan-500  " />
          <h1 className="text-2xl font-bold">Analyse & Optimisation</h1>
          <p className="font-semibold text-gray-500">Audit complet de votre présence digitale et recommandations stratégiques pour améliorer vos performances et atteindre vos objectifs.</p>
          <button className="text-cyan-500 font-bold"><Link href="">En savoir plus<ArrowRight className="inline " /></Link></button>
        </div>
        </div>
      </div>
/*---nos realisations -*/

      <div className="bg-gray-100 py-20">
      <h1 className="text-black text-center text-4xl py-15 font-extrabold ">Nos Réalisations</h1>
      <p className="text-center text-gray-500 text-2xl px-120">Découvrez quelques-uns de nos projets récents qui illustrent notre expertise et notre approche créative dans divers domaines du digital.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-20 rounded-3xl">
        <div className="bg-white rounded-2xl cursor-pointer hover:-translate-y-2 hover:shadow-xl  overflow-hiddenshadow-md transition-all duration-300hover:-translate-y-2 hover:shadow-xlcursor-pointer">
        <div className="overflow-hidden">
          <div className="absolute top-4 right-4 bg-cyan-500 text-white px-3 py-1 rounded-full text-sm">E-commerce</div>
          <Image
            src="/image1.png"
            alt="project"
            width={500}
            height={300}
            className="w-full  h-56 object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div className="p-6">
          <h2 className="text-black text-xl font-bold mb-2 group-hover:text-cyan-600 transition">
            BookShelf
          </h2>
          <p className="text-gray-600 mb-4">
            Votre bibliothèque numérique. Des e-books de qualité accessibles instantanément.
          </p>
          <button className="text-cyan-600 font-bold "><Link href="" >Voir le projet<ExternalLink className="inline ms-3  " /></Link></button>
        </div>
        </div>
        <div className="bg-white rounded-2xl cursor-pointer hover:-translate-y-2 hover:shadow-xl  overflow-hiddenshadow-md transition-all duration-300hover:-translate-y-2 hover:shadow-xlcursor-pointer">
        <div className="overflow-hidden">
          <div className="absolute top-4 right-4 bg-cyan-500 text-white px-3 py-1 rounded-full text-sm">Marketing Digital</div>
          <Image
            src="/image2.png"
            alt="project"
            width={500}
            height={300}
            className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div className="p-6">
          <h2 className="text-xl text-black font-bold mb-2 group-hover:text-cyan-600 transition">
          Stratégie Réseaux Sociaux
          </h2>
          <p className="text-gray-600 mb-4">
   Campagne complète de gestion et création de contenu pour une marque de luxe, augmentant l'engagement de 300%
          </p>
         <button className="text-cyan-600 font-bold "><Link href="" >Voir le projet<ExternalLink className="inline ms-3  " /></Link></button>
        </div>
        </div>
        <div className="bg-white rounded-2xl cursor-pointer hover:-translate-y-2 hover:shadow-xl  overflow-hiddenshadow-md transition-all duration-300hover:-translate-y-2 hover:shadow-xlcursor-pointer">
        <div className="overflow-hidden">
          <div className="absolute top-4 right-4 bg-cyan-500 text-white px-3 py-1 rounded-full text-sm">Automatisation</div>
          <Image
            src="/image4.jpg"
            alt="project"
            width={500}
            height={300}
            className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div className="p-6">
          <h2 className="text-xl text-black font-bold mb-2 group-hover:text-cyan-600 transition">
           SynergERP
          </h2>
          <p className="text-gray-600 mb-4">
            Système de gestion intégré pour une PME avec automatisation des processus clés et reporting en temps réel.
          </p>
          <button className="text-cyan-600 font-bold "><Link href="" >Voir le projet<ExternalLink className="inline ms-3  " /></Link></button>
        </div>
        </div>
        <div className="bg-white rounded-2xl cursor-pointer hover:-translate-y-2 hover:shadow-xl  overflow-hiddenshadow-md transition-all duration-300hover:-translate-y-2 hover:shadow-xlcursor-pointer">
        <div className="overflow-hidden">
          <div className="absolute top-4 right-4 bg-cyan-500 text-white px-3 py-1 rounded-full text-sm">Développement</div>
          <Image
            src="/image3.png"
            alt="project"
            width={500}
            height={300}
            className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div className="p-6">
          <h2 className="text-xl text-black font-bold mb-2 group-hover:text-cyan-600 transition">
           Application Mobile
          </h2>
          <p className="text-gray-600 mb-4">
            Application mobile native pour la gestion de services à domicile avec géolocalisation et paiement intégré.
          </p>
         <button className="text-cyan-600 font-bold "><Link href="" >Voir le projet<ExternalLink className="inline ms-3  " /></Link></button>
        </div>
        </div>
        <div className="bg-white rounded-2xl cursor-pointer hover:-translate-y-2 hover:shadow-xl  overflow-hiddenshadow-md transition-all duration-300hover:-translate-y-2 hover:shadow-xlcursor-pointer">
        <div className="overflow-hidden">
          <div className="absolute top-4 right-4 bg-cyan-500 text-white px-3 py-1 rounded-full text-sm">Web Design</div>
          <Image
            src="/image5.png"
            alt="project"
            width={500}
            height={300}
            className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div className="p-6">
          <h2 className="text-xl text-black font-bold mb-2 group-hover:text-cyan-600 transition">
            GlobalSolution & Services
          </h2>
          <p className="text-gray-600 mb-4">
            Site web moderne et responsive pour une entreprise de logistique et transport avec animations fluides et design épuré.
          </p>
          <button className="text-cyan-600 font-bold "><Link href="" >Voir le projet<ExternalLink className="inline ms-3  " /></Link></button>
        </div>
        </div>
        <div className="bg-white rounded-2xl cursor-pointer hover:-translate-y-2 hover:shadow-xl  overflow-hiddenshadow-md transition-all duration-300hover:-translate-y-2 hover:shadow-xlcursor-pointer">
        <div className="overflow-hidden">
          <div className="absolute top-4 right-4 bg-cyan-500 text-white px-3 py-1 rounded-full text-sm">IA & Automatisation</div>
          <Image
            src="/image6.png"
            alt="project"
            width={500}
            height={300}
            className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div className="p-6">
          <h2 className="text-xl text-black font-bold mb-2 group-hover:text-cyan-600 transition">
           Lukia
          </h2>
          <p className="text-gray-600 mb-4">
            Chatbot intelligent pour le service client avec traitement du langage naturel et intégration CRM.
          </p>
          <button className="text-cyan-600 font-bold "><Link href="" >Voir le projet<ExternalLink className="inline ms-3  " /></Link></button>
        </div>
        </div>
        <div className="flex justify-center p-6"><button  className="text-cyan-600 font-bold border-2 rounded-3xl p-4 hover:bg-cyan-500  hover:text-white "><Link href="">Voir tous les projets<ArrowRight className="inline ms-3  " /></Link></button></div>
      </div>
      /*contact*/
      <div className="bg-cyan-500 text-center">
        <h1 className="text-white text-5xl font-bold py-12">Prêt à transformer votre présence digitale ?</h1>
        <p className="px-80 py-8 text-xl">Contactez-nous dès aujourd'hui pour discuter de votre projet et obtenir une solution sur mesure adaptée à vos besoins et objectifs.</p>
        <div ><button className="border-1 p-4 rounded-4xl bg-white text-cyan-500 font-bold  hover:shadow-xl  "><Link href=""><Mail className="inline" />Demander un devis</Link></button></div>
        <div className="py-8"><button className="border-1 p-4 rounded-4xl hover:bg-white hover:text-cyan-500 font-bold  "><Link href=""><Phone className="inline" />Nous appeler</Link></button></div>
      </div>

      /**contact */
      <div>
        <div>
          <h1 className="text-black text-center text-4xl py-15 font-extrabold ">Contactez-nous</h1>
          <p className="text-center text-gray-500 text-xl px-120">Nous sommes à votre écoute pour répondre à toutes vos questions et discuter de vos projets digitaux.</p>
        </div>
        <div className="text-gray-500 p-20 space-y-3 text-xl">
          <h1 className="text-black font-bold">Nos Coordonnées</h1>
          <div>
            <h2 className="text-black font-bold"><MapPin className="inline text-cyan-500" />Addresse</h2>
            <p>Douala, Cameroun, Ndongbong ecole royale</p>
          </div>
          <div>
            <h2 className="text-black font-bold"><Mail className="inline text-cyan-500"/>Email</h2>
            <p>contactzoldickentreprise@gmail.com</p>
          </div>
          <div>
            <h2 className="text-black font-bold"><Phone className="inline text-cyan-500"/>Téléphone</h2>
            <p>+237 6 51 63 25 52</p>
          </div>
        </div>
      </div>
/**Formulaire */
      <div className="text-black text-xl font-extrabold  px-15  py-10">
        <form action="" className="bg-gray-100">
        <div>
            <label className="block mb-1 font-medium">Nom</label>
            <input type="text"className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-cyan-500" />
          </div>
            <div>
            <label className="block mb-1 font-medium">Email</label>
            <input type="email"className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-cyan-500"/>
          </div>
          <div>
            <label className="block mb-1 font-medium">Sujet</label>
            <input type="text" className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-cyan-500"/>
          </div>
          <div>
            <label className="block mb-1 font-medium">Message</label>
            <textarea rows={5} className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-cyan-500" ></textarea>
          </div>
             <button type="submit" className="w-full bg-cyan-500 text-white py-3 rounded-lg  hover:bg-cyan-600 transition-all duration-300  active:scale-95 flex items-center justify-center gap-2" ><Send />Envoyer le message</button>
          </form>
      </div>
      </div>
    </main>
    <footer className="bg-gray-800 text-gray-200 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 p-20">
      <div className="px-6 text-xl space-y-5  py-15">
      <h1 className="font-black">Zoldick.</h1>
      <p>Votre partenaire de confiance pour l'innovation digitale en Afrique. Transformons ensemble votre vision en réalité numérique.</p>
      <div></div>
      </div>
      <div className="px-6 text-xl space-y-3 ">
      <h1  className="font-black">Liens Rapides</h1>
      <div >
      <ul className=" text-gray-500 space-y-3">
      <li className=" hover:text-cyan-500 transition"><Link href="">Accuiel</Link></li>
      <li className=" hover:text-cyan-500 transition"><Link href=""> A propos</Link></li>
      <li className=" hover:text-cyan-500 transition"><Link href="">Services</Link></li>
      <li className=" hover:text-cyan-500 transition"><Link href="">Portfolio</Link></li>
      <li className=" hover:text-cyan-500 transition"><Link href="">Contact</Link></li>
      <li className=" hover:text-cyan-500 transition"><Link href="">Boutique</Link></li>
    </ul>
      </div>
      </div>
      <div className="px-6 text-xl space-y-3">
      <h1 className="font-black">Nos Services</h1>
       <div >
      <ul className=" text-gray-500 space-y-3">
      <li className=" hover:text-cyan-500 transition"><Link href="">Création de Sites Web</Link></li>
      <li className=" hover:text-cyan-500 transition"><Link href=""> Marketing Digital</Link></li>
      <li className=" hover:text-cyan-500 transition"><Link href="">Solutions No-Code</Link></li>
      <li className=" hover:text-cyan-500 transition"><Link href="">ERP/CRM Sur Mesure</Link></li>
      <li className=" hover:text-cyan-500 transition"><Link href="">Formation Digital</Link></li>
      <li className=" hover:text-cyan-500 transition"><Link href="">Analyse & Optimisation</Link></li>
    </ul>
      </div>
      </div>
      <div className="space-y-5 text-xl">
      <h1 className="font-black">Contact</h1>
      <div className="space-y-8 ">
        <div className="flex space-x-3">
        <MapPin className="inline text-cyan-500 " /><p>Douala, Cameroun, Ndongbong ecole royale</p>
          </div>
          <div  className="flex space-x-3">
          <Mail className="inline text-cyan-500"/><p><Link href="" className="hover:text-cyan-500">leoneldjibril2006@gmail.com</Link></p>
          </div>
          <div  className="flex space-x-3">
          <Phone className="inline text-cyan-500"/><p>+237 6 51 63 25 52</p> 
          </div>
      </div>
      </div>
      <hr className="px-170 text-cyan-800" />
      <div className=" text-gray-500 py-10 ">
        <p className="">© 2026 Zoldick Entreprise. Tous droits réservés.</p>
         <div className="" >
      <ul className=" text-gray-500 space-y-3  flex justify-between">
      <li className=" hover:text-cyan-500 transition"><Link href="">Politique de confidentialité</Link></li>
      <li className=" hover:text-cyan-500 transition"><Link href=""> Conditions générales</Link></li>
      <li className=" hover:text-cyan-500 transition"><Link href="">Mentions légales</Link></li>
    </ul>
      </div>
      </div>
    </footer>
    </div>
    
  );
}



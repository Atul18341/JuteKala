import React from "react";
import { Users, Globe, Factory, } from "lucide-react";
export const AboutPage = ({ t }) => (
  <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
    <h1 className="text-5xl font-extrabold text-gray-900 mb-6 border-b pb-4 border-green-200">{t('our_story')}</h1>
    <p className="text-xl text-gray-700 mb-8">
      {t('story_description')}
    </p>

    <div className="grid md:grid-cols-3 gap-8 text-center mt-12">
      <div className="p-6 bg-green-50 rounded-xl shadow-lg">
        <Factory size={36} className="text-green-700 mx-auto mb-4" />
        <h3 className="text-2xl font-bold mb-2 text-gray-800">{t('ethical_sourcing')}</h3>
        <p className="text-gray-600">{t('sourcing_desc')}</p>
      </div>
      <div className="p-6 bg-green-50 rounded-xl shadow-lg">
        <Users size={36} className="text-green-700 mx-auto mb-4" />
        <h3 className="text-2xl font-bold mb-2 text-gray-800">{t('artisan_empowerment')}</h3>
        <p className="text-gray-600">{t('artisan_desc')}</p>
      </div>
      <div className="p-6 bg-green-50 rounded-xl shadow-lg">
        <Globe size={36} className="text-green-700 mx-auto mb-4" />
        <h3 className="text-2xl font-bold mb-2 text-gray-800">{t('biodegradable')}</h3>
        <p className="text-gray-600">{t('biodegradable_desc')}</p>
      </div>
    </div>
  </div>
);
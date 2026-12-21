import {LanguageCode} from './globalMarkets';

export interface TranslationBundle {
  nav: {
    models: string;
    compare: string;
    inventory: string;
    sourcing: string;
    track: string;
    whatsappOrder: string;
  };
  marketBar: {
    destination: string;
    currency: string;
    language: string;
    saved: string;
    favourites: string;
    indicativeNotice: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subheadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  configurator: {
    kicker: string;
    title: string;
    saveBuild: string;
    savedBuild: string;
    addFavourite: string;
    favourited: string;
    orderBtn: string;
    indicativeBadge: string;
    confirmedMarketNote: string;
    howToGet: string;
  };
  comparison: {
    kicker: string;
    title: string;
    subtitle: string;
    modelYear: string;
    range: string;
    acceleration: string;
    seating: string;
    cargo: string;
    dimensions: string;
    charging: string;
    price: string;
    configureAction: string;
    orderAction: string;
  };
  sourcing: {
    kicker: string;
    title: string;
    subtitle: string;
    tabLocal: string;
    tabInternational: string;
    deliveryTitle: string;
    estimatorTitle: string;
    estimatorNote: string;
    submitEnquiry: string;
  };
  tracking: {
    kicker: string;
    title: string;
    subtitle: string;
    refPlaceholder: string;
    pinPlaceholder: string;
    checkStatus: string;
    notFound: string;
  };
  experience: {
    faqTitle: string;
    reviewsTitle: string;
    galleryTitle: string;
    supportTitle: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationBundle> = {
  en: {
    nav: {
      models: 'Models',
      compare: 'Compare',
      inventory: 'Inventory',
      sourcing: 'Sourcing',
      track: 'Track Order',
      whatsappOrder: 'WhatsApp Order',
    },
    marketBar: {
      destination: 'Destination',
      currency: 'Currency',
      language: 'Language',
      saved: 'Saved Builds',
      favourites: 'Favourites',
      indicativeNotice: 'Indicative conversion shown — final pricing confirmed per market.',
    },
    hero: {
      kicker: 'Global EV Showroom · Direct Sourcing & WhatsApp Concierge',
      headline: 'Electric performance, ordered and delivered worldwide.',
      subheadline:
        'Configure new and ready-to-ship Tesla vehicles, compare global market specs, estimate landed delivery costs, and connect directly with your regional specialist on WhatsApp.',
      ctaPrimary: 'Configure & Order on WhatsApp',
      ctaSecondary: 'Browse Ready Inventory',
    },
    configurator: {
      kicker: '01. Live Vehicle Configurator',
      title: 'Select your Tesla and order directly on WhatsApp',
      saveBuild: 'Save Configuration',
      savedBuild: 'Configuration Saved',
      addFavourite: 'Save to Favourites',
      favourited: 'In Favourites',
      orderBtn: 'Order on WhatsApp',
      indicativeBadge: 'Indicative converted price',
      confirmedMarketNote: 'Confirmed market pricing',
      howToGet: 'How to get this model:',
    },
    comparison: {
      kicker: '02. Global Model Comparison',
      title: 'Compare all five Tesla models side by side',
      subtitle:
        'Evaluate range, acceleration, seating, cargo volume, dimensions, charging standards, and indicative market pricing.',
      modelYear: 'Model Year',
      range: 'EPA / WLTP Est. Range',
      acceleration: '0–60 mph',
      seating: 'Seating Capacity',
      cargo: 'Max Cargo Volume',
      dimensions: 'L × W × H',
      charging: 'Peak DC Charging',
      price: 'Starting Price',
      configureAction: 'Configure',
      orderAction: 'Enquire on WhatsApp',
    },
    sourcing: {
      kicker: '04. International Sourcing & Landed Delivery',
      title: 'Purchase locally or source globally to your destination',
      subtitle:
        'Request an in-market vehicle or source from US, EU, UK, or China inventory with transparent shipping, customs, and registration guidance.',
      tabLocal: 'Local Market Purchase',
      tabInternational: 'International Sourcing',
      deliveryTitle: 'Destination Delivery & Compliance Guide',
      estimatorTitle: 'Indicative Landed-Cost Estimator',
      estimatorNote:
        'All landed-cost figures are indicative estimates only until formally confirmed in writing by the sales and logistics team.',
      submitEnquiry: 'Send Sourcing Enquiry via WhatsApp',
    },
    tracking: {
      kicker: '05. Customer Order Tracking',
      title: 'Track your enquiry or confirmed Tesla order',
      subtitle:
        'Enter your unique enquiry reference and 6-character verification code to check live preparation, shipping, and customs milestones.',
      refPlaceholder: 'Reference (e.g. TD-2026-4821)',
      pinPlaceholder: 'Verification PIN (e.g. 7K9M2P)',
      checkStatus: 'Check Status',
      notFound: 'No matching record found. Verify your reference and PIN or contact support.',
    },
    experience: {
      faqTitle: 'Frequently Asked Questions',
      reviewsTitle: 'Verified Customer Deliveries',
      galleryTitle: 'Global Delivery Gallery',
      supportTitle: 'Direct WhatsApp Customer Support',
    },
  },
  fr: {
    nav: {
      models: 'Modèles',
      compare: 'Comparer',
      inventory: 'Inventaire',
      sourcing: 'Importation',
      track: 'Suivi',
      whatsappOrder: 'Commander WhatsApp',
    },
    marketBar: {
      destination: 'Destination',
      currency: 'Devise',
      language: 'Langue',
      saved: 'Configs sauvées',
      favourites: 'Favoris',
      indicativeNotice: 'Conversion indicative — tarif final confirmé par marché.',
    },
    hero: {
      kicker: 'Showroom Électrique Mondial · Sourcing & Conciergerie WhatsApp',
      headline: 'La performance électrique, commandée et livrée dans le monde entier.',
      subheadline:
        'Configurez votre Tesla, comparez les spécifications internationales, estimez les frais de livraison et échangez directement avec notre équipe régionale sur WhatsApp.',
      ctaPrimary: 'Configurer & Commander sur WhatsApp',
      ctaSecondary: 'Voir le stock disponible',
    },
    configurator: {
      kicker: '01. Configurateur en direct',
      title: 'Choisissez votre Tesla et commandez directement sur WhatsApp',
      saveBuild: 'Sauvegarder',
      savedBuild: 'Sauvegardée',
      addFavourite: 'Ajouter aux favoris',
      favourited: 'Dans les favoris',
      orderBtn: 'Commander sur WhatsApp',
      indicativeBadge: 'Prix converti indicatif',
      confirmedMarketNote: 'Prix marché confirmé',
      howToGet: 'Comment obtenir ce modèle :',
    },
    comparison: {
      kicker: '02. Comparatif des modèles',
      title: 'Comparez les cinq modèles Tesla côte à côte',
      subtitle:
        'Comparez autonomie, accélération, capacité, volume de coffre, dimensions et recharge rapide.',
      modelYear: 'Année modèle',
      range: 'Autonomie estimée',
      acceleration: '0–60 mph',
      seating: 'Places',
      cargo: 'Volume utile max',
      dimensions: 'L × l × H',
      charging: 'Recharge rapide DC',
      price: 'À partir de',
      configureAction: 'Configurer',
      orderAction: 'Demander sur WhatsApp',
    },
    sourcing: {
      kicker: '04. Sourcing International & Livraison',
      title: 'Achat local ou importation internationale sur mesure',
      subtitle:
        'Commandez un véhicule disponible localement ou sourcez depuis les États-Unis, l’Europe, le Royaume-Uni ou la Chine avec accompagnement douanier.',
      tabLocal: 'Achat marché local',
      tabInternational: 'Sourcing international',
      deliveryTitle: 'Informations de livraison & conformité',
      estimatorTitle: 'Estimateur indicatif du coût rendu',
      estimatorNote:
        'Estimations purement indicatives jusqu’à confirmation écrite de notre équipe commerciale et logistique.',
      submitEnquiry: 'Envoyer la demande via WhatsApp',
    },
    tracking: {
      kicker: '05. Suivi de commande client',
      title: 'Suivez votre demande ou commande Tesla',
      subtitle:
        'Saisissez votre référence unique et votre code de vérification à 6 caractères pour consulter l’avancement.',
      refPlaceholder: 'Référence (ex. TD-2026-4821)',
      pinPlaceholder: 'Code PIN (ex. 7K9M2P)',
      checkStatus: 'Vérifier le statut',
      notFound: 'Aucun dossier trouvé. Vérifiez votre référence et votre code PIN.',
    },
    experience: {
      faqTitle: 'Questions fréquentes',
      reviewsTitle: 'Livraisons clients vérifiées',
      galleryTitle: 'Galerie des livraisons',
      supportTitle: 'Support client WhatsApp',
    },
  },
  it: {
    nav: {
      models: 'Modelli',
      compare: 'Confronta',
      inventory: 'Inventario',
      sourcing: 'Importazione',
      track: 'Ordini',
      whatsappOrder: 'Ordina WhatsApp',
    },
    marketBar: {
      destination: 'Destinazione',
      currency: 'Valuta',
      language: 'Lingua',
      saved: 'Configurazioni',
      favourites: 'Preferiti',
      indicativeNotice: 'Conversione indicativa — prezzo finale confermato dal team.',
    },
    hero: {
      kicker: 'Showroom EV Globale · Sourcing Internazionale & WhatsApp',
      headline: 'Prestazioni elettriche, ordinate e consegnate ovunque.',
      subheadline:
        'Configura la tua Tesla, confronta le specifiche globali, stima i costi di consegna e contatta direttamente il nostro consulente regionale su WhatsApp.',
      ctaPrimary: 'Configura e Ordina su WhatsApp',
      ctaSecondary: 'Sfoglia inventario pronto',
    },
    configurator: {
      kicker: '01. Configuratore dal vivo',
      title: 'Seleziona la tua Tesla e ordina su WhatsApp',
      saveBuild: 'Salva configurazione',
      savedBuild: 'Salvata',
      addFavourite: 'Salva nei preferiti',
      favourited: 'Nei preferiti',
      orderBtn: 'Ordina su WhatsApp',
      indicativeBadge: 'Prezzo convertito indicativo',
      confirmedMarketNote: 'Prezzo di mercato confermato',
      howToGet: 'Come ottenere questo modello:',
    },
    comparison: {
      kicker: '02. Confronto modelli',
      title: 'Confronta tutti e cinque i modelli Tesla',
      subtitle:
        'Analizza autonomia, accelerazione, posti, capacità di carico, dimensioni e ricarica.',
      modelYear: 'Anno modello',
      range: 'Autonomia stimata',
      acceleration: '0–60 mph',
      seating: 'Posti',
      cargo: 'Capacità di carico',
      dimensions: 'L × P × A',
      charging: 'Ricarica DC max',
      price: 'Prezzo base',
      configureAction: 'Configura',
      orderAction: 'Richiedi su WhatsApp',
    },
    sourcing: {
      kicker: '04. Sourcing Internazionale & Consegna',
      title: 'Acquisto locale o approvvigionamento internazionale',
      subtitle:
        'Richiedi un veicolo nel tuo mercato o importalo da USA, UE, Regno Unito o Cina con supporto doganale.',
      tabLocal: 'Acquisto mercato locale',
      tabInternational: 'Sourcing internazionale',
      deliveryTitle: 'Dettagli consegna e conformità',
      estimatorTitle: 'Stima indicativa costi di consegna',
      estimatorNote:
        'Tutti i valori sono stime indicative fino a conferma scritta del team vendite.',
      submitEnquiry: 'Invia richiesta su WhatsApp',
    },
    tracking: {
      kicker: '05. Tracciamento Ordini',
      title: 'Controlla lo stato della tua richiesta o ordine',
      subtitle:
        'Inserisci il codice riferimento e il PIN di verifica a 6 caratteri per consultare lo stato attuale.',
      refPlaceholder: 'Riferimento (es. TD-2026-4821)',
      pinPlaceholder: 'PIN verifica (es. 7K9M2P)',
      checkStatus: 'Verifica stato',
      notFound: 'Nessun ordine trovato. Controlla riferimento e PIN.',
    },
    experience: {
      faqTitle: 'Domande frequenti',
      reviewsTitle: 'Testimonianze verificate',
      galleryTitle: 'Galleria consegne globali',
      supportTitle: 'Supporto clienti WhatsApp',
    },
  },
  de: {
    nav: {
      models: 'Modelle',
      compare: 'Vergleich',
      inventory: 'Bestand',
      sourcing: 'Import',
      track: 'Status',
      whatsappOrder: 'WhatsApp-Bestellung',
    },
    marketBar: {
      destination: 'Zielland',
      currency: 'Währung',
      language: 'Sprache',
      saved: 'Gespeichert',
      favourites: 'Favoriten',
      indicativeNotice: 'Unverbindliche Umrechnung — verbindlicher Marktpreis auf Anfrage.',
    },
    hero: {
      kicker: 'Globaler EV-Showroom · Weltweites Sourcing & WhatsApp-Beratung',
      headline: 'Elektrische Performance, weltweit bestellt und geliefert.',
      subheadline:
        'Konfigurieren Sie Ihren Tesla, vergleichen Sie globale Spezifikationen, kalkulieren Sie Lieferkosten und sprechen Sie direkt per WhatsApp mit Ihrem Regionalteam.',
      ctaPrimary: 'Konfigurieren & per WhatsApp bestellen',
      ctaSecondary: 'Sofort verfügbare Fahrzeuge',
    },
    configurator: {
      kicker: '01. Live-Fahrzeugkonfigurator',
      title: 'Wählen Sie Ihren Tesla und bestellen Sie direkt per WhatsApp',
      saveBuild: 'Konfiguration speichern',
      savedBuild: 'Gespeichert',
      addFavourite: 'Als Favorit merken',
      favourited: 'Favorisiert',
      orderBtn: 'Per WhatsApp bestellen',
      indicativeBadge: 'Unverbindlicher Umrechnungspreis',
      confirmedMarketNote: 'Bestätigter Marktpreis',
      howToGet: 'So erhalten Sie dieses Modell:',
    },
    comparison: {
      kicker: '02. Modellvergleich',
      title: 'Alle fünf Tesla-Modelle im direkten Vergleich',
      subtitle:
        'Vergleichen Sie Reichweite, Beschleunigung, Sitzplätze, Ladevolumen, Abmessungen und Ladeleistung.',
      modelYear: 'Modelljahr',
      range: 'Geschätzte Reichweite',
      acceleration: '0–60 mph',
      seating: 'Sitzplätze',
      cargo: 'Max. Ladevolumen',
      dimensions: 'L × B × H',
      charging: 'DC-Ladeleistung',
      price: 'Einstiegspreis',
      configureAction: 'Konfigurieren',
      orderAction: 'Per WhatsApp anfragen',
    },
    sourcing: {
      kicker: '04. Internationales Sourcing & Lieferung',
      title: 'Lokaler Kauf oder weltweite Fahrzeugbeschaffung',
      subtitle:
        'Erwerben Sie Fahrzeuge direkt in Ihrem Zielmarkt oder lassen Sie ein Wunschfahrzeug international mit Zoll- und Zulassungshilfe beschaffen.',
      tabLocal: 'Lokaler Kauf',
      tabInternational: 'Internationales Sourcing',
      deliveryTitle: 'Liefer-, Zoll- & Zulassungshinweise',
      estimatorTitle: 'Unverbindlicher Gesamtkosten-Rechner',
      estimatorNote:
        'Alle Angaben sind unverbindliche Richtwerte bis zur schriftlichen Bestätigung durch unser Vertriebsteam.',
      submitEnquiry: 'Sourcing-Anfrage per WhatsApp senden',
    },
    tracking: {
      kicker: '05. Auftragsverfolgung',
      title: 'Status Ihrer Anfrage oder Bestellung prüfen',
      subtitle:
        'Geben Sie Ihre Referenznummer und den 6-stelligen Verifizierungscode ein, um den aktuellen Lieferstatus abzurufen.',
      refPlaceholder: 'Referenz (z. B. TD-2026-4821)',
      pinPlaceholder: 'PIN-Code (z. B. 7K9M2P)',
      checkStatus: 'Status prüfen',
      notFound: 'Kein passender Eintrag gefunden. Bitte Referenz und PIN prüfen.',
    },
    experience: {
      faqTitle: 'Häufig gestellte Fragen',
      reviewsTitle: 'Verifizierte Kundenauslieferungen',
      galleryTitle: 'Auslieferungsgalerie',
      supportTitle: 'Direkter WhatsApp-Kundensupport',
    },
  },
  es: {
    nav: {
      models: 'Modelos',
      compare: 'Comparar',
      inventory: 'Inventario',
      sourcing: 'Importación',
      track: 'Seguimiento',
      whatsappOrder: 'Pedir WhatsApp',
    },
    marketBar: {
      destination: 'Destino',
      currency: 'Moneda',
      language: 'Idioma',
      saved: 'Guardados',
      favourites: 'Favoritos',
      indicativeNotice: 'Conversión indicativa — precio final confirmado por mercado.',
    },
    hero: {
      kicker: 'Showroom Eléctrico Global · Sourcing y Asesoría por WhatsApp',
      headline: 'Rendimiento eléctrico, pedido y entregado en todo el mundo.',
      subheadline:
        'Configura tu Tesla, compara especificaciones globales, estima costes de entrega internacional y habla directamente con tu asesor regional en WhatsApp.',
      ctaPrimary: 'Configurar y Pedir por WhatsApp',
      ctaSecondary: 'Ver inventario listo',
    },
    configurator: {
      kicker: '01. Configurador en vivo',
      title: 'Elige tu Tesla y realiza tu pedido por WhatsApp',
      saveBuild: 'Guardar configuración',
      savedBuild: 'Guardada',
      addFavourite: 'Guardar en favoritos',
      favourited: 'En favoritos',
      orderBtn: 'Pedir por WhatsApp',
      indicativeBadge: 'Precio convertido indicativo',
      confirmedMarketNote: 'Precio confirmado de mercado',
      howToGet: 'Cómo obtener este modelo:',
    },
    comparison: {
      kicker: '02. Comparativa de modelos',
      title: 'Compara los cinco modelos Tesla lado a lado',
      subtitle:
        'Analiza autonomía, aceleración, plazas, capacidad de carga, dimensiones y carga rápida.',
      modelYear: 'Año modelo',
      range: 'Autonomía estimada',
      acceleration: '0–60 mph',
      seating: 'Plazas',
      cargo: 'Capacidad máxima',
      dimensions: 'L × A × H',
      charging: 'Carga rápida DC',
      price: 'Precio inicial',
      configureAction: 'Configurar',
      orderAction: 'Consultar por WhatsApp',
    },
    sourcing: {
      kicker: '04. Sourcing Internacional y Entrega',
      title: 'Compra local o importación internacional a medida',
      subtitle:
        'Solicita vehículos en tu mercado o encárgalos desde EE. UU., Europa, Reino Unido o China con gestión logística y aduanera.',
      tabLocal: 'Compra en mercado local',
      tabInternational: 'Sourcing internacional',
      deliveryTitle: 'Guía de envío, aduanas y registro',
      estimatorTitle: 'Estimador indicativo de coste total',
      estimatorNote:
        'Cifras orientativas hasta confirmación formal por escrito de nuestro equipo de ventas.',
      submitEnquiry: 'Enviar solicitud por WhatsApp',
    },
    tracking: {
      kicker: '05. Seguimiento de pedidos',
      title: 'Consulta tu solicitud o pedido Tesla',
      subtitle:
        'Introduce tu referencia única y código PIN de 6 caracteres para ver el estado actual.',
      refPlaceholder: 'Referencia (ej. TD-2026-4821)',
      pinPlaceholder: 'PIN de verificación (ej. 7K9M2P)',
      checkStatus: 'Consultar estado',
      notFound: 'No se encontró ningún registro con esa referencia y PIN.',
    },
    experience: {
      faqTitle: 'Preguntas frecuentes',
      reviewsTitle: 'Entregas verificadas',
      galleryTitle: 'Galería de entregas',
      supportTitle: 'Soporte directo por WhatsApp',
    },
  },
  zh: {
    nav: {
      models: '车型',
      compare: '对比',
      inventory: '现车库存',
      sourcing: '全球寻车',
      track: '订单追踪',
      whatsappOrder: 'WhatsApp 订购',
    },
    marketBar: {
      destination: '交付国家/地区',
      currency: '货币',
      language: '语言',
      saved: '已保存配置',
      favourites: '收藏车型',
      indicativeNotice: '当前为参考汇率换算价格，最终成交价以市场确认为准。',
    },
    hero: {
      kicker: '全球电动展厅 · 跨境寻车与 WhatsApp 专属顾问',
      headline: '纯电性能座驾，全球直订交付。',
      subheadline:
        '在线选配全新及现车 Tesla，横向对比全系规格，估算目的地清关与运抵费用，并通过 WhatsApp 直连区域销售顾问。',
      ctaPrimary: '立即选配并通过 WhatsApp 订购',
      ctaSecondary: '浏览即刻交付现车',
    },
    configurator: {
      kicker: '01. 实时车辆选配器',
      title: '选择您的 Tesla 并通过 WhatsApp 直接下单',
      saveBuild: '保存配置',
      savedBuild: '配置已保存',
      addFavourite: '加入收藏',
      favourited: '已收藏',
      orderBtn: '通过 WhatsApp 订购',
      indicativeBadge: '参考换算价格',
      confirmedMarketNote: '确认市场价格',
      howToGet: '如何获取该车型：',
    },
    comparison: {
      kicker: '02. 全系车型对比',
      title: '五款 Tesla 车型核心参数对比',
      subtitle: '对比续航里程、加速性能、座位数、储物空间、车身尺寸与充电规格。',
      modelYear: '年款',
      range: '预估续航',
      acceleration: '0–60 mph 加速',
      seating: '座位布局',
      cargo: '最大载物空间',
      dimensions: '长 × 宽 × 高',
      charging: '直流快充峰值',
      price: '起售价',
      configureAction: '立即选配',
      orderAction: 'WhatsApp 咨询',
    },
    sourcing: {
      kicker: '04. 国际寻车与目的地交付',
      title: '本地市场直购或全球跨境寻车交付',
      subtitle: '可订购本地现车，或委托从美国、欧洲、英国及中国车源调拨并办理出口清关。',
      tabLocal: '本地市场购买',
      tabInternational: '国际跨境寻车',
      deliveryTitle: '目的地运输与合规指引',
      estimatorTitle: '到岸总成本参考估算',
      estimatorNote: '所有费用仅为参考估算，以销售与物流团队书面确认为准。',
      submitEnquiry: '通过 WhatsApp 发送寻车需求',
    },
    tracking: {
      kicker: '05. 客户订单追踪',
      title: '查询您的购车咨询或订单进度',
      subtitle: '输入专属订单参考号与 6 位验证码，查看备车、海运与清关状态。',
      refPlaceholder: '参考号（如 TD-2026-4821）',
      pinPlaceholder: '6 位验证码（如 7K9M2P）',
      checkStatus: '查询状态',
      notFound: '未找到匹配订单，请核对参考号与验证码。',
    },
    experience: {
      faqTitle: '常见问题解答',
      reviewsTitle: '真实客户交付评价',
      galleryTitle: '全球交付实拍画廊',
      supportTitle: 'WhatsApp 专属客服支持',
    },
  },
  ja: {
    nav: {
      models: 'モデル',
      compare: '比較',
      inventory: '在庫車',
      sourcing: '国際調達',
      track: '注文追跡',
      whatsappOrder: 'WhatsAppで注文',
    },
    marketBar: {
      destination: '配送先国',
      currency: '通貨',
      language: '言語',
      saved: '保存済み',
      favourites: 'お気に入り',
      indicativeNotice: '表示価格は参考換算額です。最終価格は市場ごとに確定します。',
    },
    hero: {
      kicker: 'グローバルEVショールーム · 国際調達 & WhatsAppコンシェルジュ',
      headline: '電気のパフォーマンスを、世界中へダイレクトに。',
      subheadline:
        'Teslaの新車・即納在庫をオンラインで構成し、スペック比較、輸入・輸送費用の試算、地域担当チームへのWhatsApp直接注文が可能です。',
      ctaPrimary: '仕様を選んでWhatsAppで注文',
      ctaSecondary: '即納在庫を見る',
    },
    configurator: {
      kicker: '01. ライブ車両コンフィギュレーター',
      title: 'Teslaを選択してWhatsAppで直接注文',
      saveBuild: '構成を保存',
      savedBuild: '保存済み',
      addFavourite: 'お気に入りに追加',
      favourited: 'お気に入り済み',
      orderBtn: 'WhatsAppで注文する',
      indicativeBadge: '参考換算価格',
      confirmedMarketNote: '確定市場価格',
      howToGet: 'このモデルの購入手順：',
    },
    comparison: {
      kicker: '02. モデル比較',
      title: 'Tesla全5モデルの主要スペックを比較',
      subtitle: '航続距離、加速性能、乗車定員、積載容量、ボディサイズ、充電規格を確認できます。',
      modelYear: 'モデル年式',
      range: '推定航続距離',
      acceleration: '0–60 mph',
      seating: '乗車定員',
      cargo: '最大積載容量',
      dimensions: '全長 × 全幅 × 全高',
      charging: '最大DC急速充電',
      price: '開始価格',
      configureAction: '構成する',
      orderAction: 'WhatsAppで問い合わせ',
    },
    sourcing: {
      kicker: '04. 国際車両調達・配送案内',
      title: '現地購入または海外市場からのダイレクト調達',
      subtitle:
        '選択国の在庫車への問い合わせ、または米国・欧州・英国・中国などからの国際調達・通関サポートを依頼できます。',
      tabLocal: '現地マーケット購入',
      tabInternational: '国際調達リクエスト',
      deliveryTitle: '配送・輸入・登録ガイド',
      estimatorTitle: '総輸入コスト参考試算',
      estimatorNote:
        '表示金額はすべて参考見積もりであり、担当チームの書面確認をもって確定します。',
      submitEnquiry: 'WhatsAppで調達を問い合わせる',
    },
    tracking: {
      kicker: '05. 注文・問い合わせ追跡',
      title: 'お問い合わせ・確定注文のステータス確認',
      subtitle: '専用の照会番号と6桁の確認PINを入力して現在の進行状況を確認してください。',
      refPlaceholder: '照会番号（例: TD-2026-4821）',
      pinPlaceholder: '確認PIN（例: 7K9M2P）',
      checkStatus: 'ステータス確認',
      notFound: '該当する記録が見つかりません。照会番号とPINをご確認ください。',
    },
    experience: {
      faqTitle: 'よくあるご質問',
      reviewsTitle: 'お客様の納車レビュー',
      galleryTitle: 'グローバル納車ギャラリー',
      supportTitle: 'WhatsAppカスタマーサポート',
    },
  },
};

export function t(lang: LanguageCode): TranslationBundle {
  return TRANSLATIONS[lang] ?? TRANSLATIONS.en;
}

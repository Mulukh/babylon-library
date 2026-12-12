const DOCUMENTS = [
  {
    "id": "Einar_Viss_in_Osnort",
    "title": "Небольшой рисунок",
    "type": "lore",
    "path": "documents/lore/Einar_Viss_in_Osnort.docx?v=dd17908959ea39f1",
    "content": "generated/manuscripts/f734704f9ab23416e82010943331d5e85c0a015eb65e47246441f3187ee70123.js"
  },
  {
    "id": "cheese_discus",
    "title": "Небольшой рисунок",
    "type": "lore",
    "path": "documents/lore/cheese_discus.docx?v=3f6a36064b767cad",
    "content": "generated/manuscripts/4454e423db58cf074a16b3efbfa0067ea65049639ca7cca8f644cd89e5483762.js"
  },
  {
    "id": "ezzerion_mastery",
    "title": "Небольшой рисунок",
    "type": "lore",
    "path": "documents/lore/ezzerion_mastery.docx?v=c3f8094bf5b4598e",
    "content": "generated/manuscripts/8d1dbcc3b0aec2de58355b7e8c32af0fa732d82c814147f613e77df7e721ccd1.js"
  },
  {
    "id": "foxandbootsnord",
    "title": "Как лиса у медведя сапоги покупала",
    "type": "lore",
    "path": "documents/lore/foxandbootsnord.docx?v=ce9bdbe4f8558f62",
    "content": "generated/manuscripts/081ba635a4678f1cef691a72f0c5a1273eaee884f931dd46aa5477e5d2876c66.js"
  },
  {
    "id": "nom-batch-01-01-cheese",
    "title": "Необычная находка",
    "type": "lore",
    "path": "documents/lore/nom-batch-01-01-cheese.docx?v=e1cf768349f599ef",
    "content": "generated/manuscripts/2b44e495a29e6000bdc28893d1a836ca899dd4a2aa992acadde6d03aeec3598f.js"
  },
  {
    "id": "nom-batch-01-02-reply-varn",
    "title": "Ответ магистру Варну",
    "type": "lore",
    "path": "documents/lore/nom-batch-01-02-reply-varn.docx?v=69b6270296e6526b",
    "content": "generated/manuscripts/78d7f58f0c7f66c9f6919dcee7d25e9ddea66202e20783b8347096ba7670b139.js"
  },
  {
    "id": "nom-batch-01-03-cheese-funding",
    "title": "О прекращении финансирования исследовательского предприятия",
    "type": "lore",
    "path": "documents/lore/nom-batch-01-03-cheese-funding.docx?v=91861dce8d4739ee",
    "content": "generated/manuscripts/644b3f587c9fb91ddb5fb2a96c54c8b139d5101ad9d77e3dba8fdfdc8eb180ae.js"
  },
  {
    "id": "nom-batch-01-04-nature-of-cheese",
    "title": "О природе сыра",
    "type": "lore",
    "path": "documents/lore/nom-batch-01-04-nature-of-cheese.docx?v=7760f564c0fd0a89",
    "content": "generated/manuscripts/1a04e20dbcc23fee09f3bd1491595c6c895ba4c2d5b4d3701cfb837c97f38ba5.js"
  },
  {
    "id": "nom-batch-01-05-chair",
    "title": "Инструкция по использованию стула",
    "type": "lore",
    "path": "documents/lore/nom-batch-01-05-chair.docx?v=9fe27e6066690767",
    "content": "generated/manuscripts/815df4f7e18a6cc52c20e1d19dd1cf12e3610124aa60822e23d8d95e79198bf8.js"
  },
  {
    "id": "nom-batch-01-06-missing-familiar",
    "title": "Объявление на городской площади",
    "type": "lore",
    "path": "documents/lore/nom-batch-01-06-missing-familiar.docx?v=e05d4aa00bbb4d30",
    "content": "generated/manuscripts/efd6f9fe4e307fa85a0614f94a2a23bd58849d69c8260ea886af4bc07e0b7c6d.js"
  },
  {
    "id": "nom-batch-01-07-margin-note",
    "title": "Записка на полях",
    "type": "lore",
    "path": "documents/lore/nom-batch-01-07-margin-note.docx?v=006d619a093b2e6d",
    "content": "generated/manuscripts/cd0c245be6238c817c8fcb2b1087a5d48bd1421097afc3e432055edc6b99502a.js"
  },
  {
    "id": "nom-batch-01-08-letter-home",
    "title": "Письмо домой",
    "type": "lore",
    "path": "documents/lore/nom-batch-01-08-letter-home.docx?v=cbefc87a117262eb",
    "content": "generated/manuscripts/d094afe780ded5756dc8181a834fc8fdf88327ab51c7c13b2d0ce05fe19253ec.js"
  },
  {
    "id": "nom-batch-01-09-dried-flower",
    "title": "Необычная находка",
    "type": "lore",
    "path": "documents/lore/nom-batch-01-09-dried-flower.docx?v=8b0e97f19167f780",
    "content": "generated/manuscripts/3681a4702f53eb26d06e35863006304c33e990b9e0dae44274d04f174dddd4f1.js"
  },
  {
    "id": "nom-batch-01-10-librarian-life",
    "title": "Из журнала библиотекаря",
    "type": "lore",
    "path": "documents/lore/nom-batch-01-10-librarian-life.docx?v=b01b322d4e344a25",
    "content": "generated/manuscripts/8987fafdf38856629ea1a3f40446dbd03f036ec1728572a96ea062ea621a968e.js"
  },
  {
    "id": "nom-batch-01-11-ship-log",
    "title": "Последняя запись в корабельном журнале",
    "type": "lore",
    "path": "documents/lore/nom-batch-01-11-ship-log.docx?v=6a1b60d24f4e1fab",
    "content": "generated/manuscripts/ddf0ef2e63715eb1f48405fdb45c9121dc866e52983da4589afad3c1dec94bbb.js"
  },
  {
    "id": "nom-batch-01-12-mirror",
    "title": "Инструкция по использованию зеркала",
    "type": "lore",
    "path": "documents/lore/nom-batch-01-12-mirror.docx?v=2a539254a2a815bf",
    "content": "generated/manuscripts/a78d380c9fa4803fea4c79ec7bfabbcfe566c636f2332d1ccf8b4d63cec22227.js"
  },
  {
    "id": "nom-batch-01-13-name-book",
    "title": "Необычная находка",
    "type": "lore",
    "path": "documents/lore/nom-batch-01-13-name-book.docx?v=44d8e4f8e1ab3c2a",
    "content": "generated/manuscripts/ee17522622cd3ada04c6af120e4e02d9b17590c76fe3148adb13814fbf82bf50.js"
  },
  {
    "id": "nom-batch-01-14-tavern-notice",
    "title": "Объявление в трактире",
    "type": "lore",
    "path": "documents/lore/nom-batch-01-14-tavern-notice.docx?v=518a19e4e6f142b0",
    "content": "generated/manuscripts/be7eb7d6516d847e61940b8f386eee719c25e5a397f7000b75d6f8c4e581e17f.js"
  },
  {
    "id": "nom-batch-01-15-necromancy-letter",
    "title": "Из переписки двух волшебников",
    "type": "lore",
    "path": "documents/lore/nom-batch-01-15-necromancy-letter.docx?v=f6ab85c67cc51629",
    "content": "generated/manuscripts/30a1887276122118927d16e826df0dfa1cd7393b7e89cf0dfe46fc8ce95e4150.js"
  },
  {
    "id": "nom-batch-01-16-shelf-note",
    "title": "Безымянная записка",
    "type": "lore",
    "path": "documents/lore/nom-batch-01-16-shelf-note.docx?v=a38d2762882cf594",
    "content": "generated/manuscripts/0d9c6b0661a0acbffb13b6d2847d0188db8ed4b01539cf6ac552f36e4e80ba67.js"
  },
  {
    "id": "nom-batch-01-17-mason",
    "title": "Каменщик",
    "type": "lore",
    "path": "documents/lore/nom-batch-01-17-mason.docx?v=2aa85e08d55ed362",
    "content": "generated/manuscripts/9206412c24429e52d15284e8d45040a420a3fb98afa7553f4fc3b3cfc793c730.js"
  },
  {
    "id": "nom-batch-01-18-umbrella",
    "title": "Инструкция по использованию зонта",
    "type": "lore",
    "path": "documents/lore/nom-batch-01-18-umbrella.docx?v=e580d730f807bd81",
    "content": "generated/manuscripts/94ea0026309004b8d3d197947d03d2b679b0f27c702f16593690122767ba53c2.js"
  },
  {
    "id": "nom-batch-01-19-sale-relic",
    "title": "Торговое объявление",
    "type": "lore",
    "path": "documents/lore/nom-batch-01-19-sale-relic.docx?v=c650d6bfe43309b0",
    "content": "generated/manuscripts/eb3ff34f79f40375b924e9ff9627e8441816854bbe90797ba060ba1ce00ef099.js"
  },
  {
    "id": "nom-batch-01-20-wooden-horse",
    "title": "Необычная находка",
    "type": "lore",
    "path": "documents/lore/nom-batch-01-20-wooden-horse.docx?v=b1cd88eacf8a1e6a",
    "content": "generated/manuscripts/117ab40fba6586a3e0a281ce7ff731ff963f08953090c949e5431fd2e06d7029.js"
  },
  {
    "id": "nom-batch-01-21-letter-father",
    "title": "Письмо отцу",
    "type": "lore",
    "path": "documents/lore/nom-batch-01-21-letter-father.docx?v=2bf040ffceedcdf7",
    "content": "generated/manuscripts/8d2da3a13761620a07a01b03ad0e1d9d503f7e5c3c495c232510b6c88d0952cf.js"
  },
  {
    "id": "nom-batch-01-22-librarian-editions",
    "title": "Из журнала библиотекаря",
    "type": "lore",
    "path": "documents/lore/nom-batch-01-22-librarian-editions.docx?v=7684610b48625415",
    "content": "generated/manuscripts/532075ca7a4b0ea3afe3fd701d218933396a9a4488cb98a978deddadb7db5352.js"
  },
  {
    "id": "nom-batch-01-23-shopping-list",
    "title": "Необычная находка",
    "type": "lore",
    "path": "documents/lore/nom-batch-01-23-shopping-list.docx?v=5ee803f3f61c6f55",
    "content": "generated/manuscripts/14f7afe8552c1f28197b196d8c6691de7339b40c6addabc341edf56658b19883.js"
  },
  {
    "id": "nom-batch-01-24-bell",
    "title": "Инструкция по использованию колокола",
    "type": "lore",
    "path": "documents/lore/nom-batch-01-24-bell.docx?v=4b80b92a498d3296",
    "content": "generated/manuscripts/4318fd8d3b1f0bf515e5a9c5b90033e3a95f26be798a82dfb90dcf03c5e0c708.js"
  },
  {
    "id": "nom-batch-01-25-expedition-expenses",
    "title": "Ведомость расходов исследовательской экспедиции",
    "type": "lore",
    "path": "documents/lore/nom-batch-01-25-expedition-expenses.docx?v=890ac70ae722a813",
    "content": "generated/manuscripts/5135fbab2c8f35691c96217f3a11d33cfcd65ff8c5be382d9601f406678c2b39.js"
  },
  {
    "id": "nom-batch-01-26-reverse-note",
    "title": "Необычная находка",
    "type": "lore",
    "path": "documents/lore/nom-batch-01-26-reverse-note.docx?v=a8c89345cb797224",
    "content": "generated/manuscripts/ab248850dd9725410653a4be14a3fd048f77b54d95f026e4fb45e99f4a659f77.js"
  },
  {
    "id": "nom-batch-01-28-unsent-letter",
    "title": "Неотправленное письмо",
    "type": "lore",
    "path": "documents/lore/nom-batch-01-28-unsent-letter.docx?v=8d3d261edb827d54",
    "content": "generated/manuscripts/c75a71e6f3b6bbc5d57069a9b5ec0e8a112abcbf56f269d78cc3dd9d82c5efc4.js"
  },
  {
    "id": "nom-batch-01-29-empty-envelope",
    "title": "Необычная находка",
    "type": "lore",
    "path": "documents/lore/nom-batch-01-29-empty-envelope.docx?v=4ca5d7e0317b1b22",
    "content": "generated/manuscripts/4a06494884a75c38aa44935a43d1d0ffd0e0c8c9aaca77ae3785feaae4d78b52.js"
  },
  {
    "id": "nom-batch-02-01",
    "title": "Внимание!",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-01.docx?v=ca5c5be07edeb135",
    "content": "generated/manuscripts/83beed983fe13a1aab98f865d86ebe6ed8bb6bd79169cbe8567314fec16852ca.js"
  },
  {
    "id": "nom-batch-02-02",
    "title": "Наблюдение",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-02.docx?v=86e341c7e2f5cebe",
    "content": "generated/manuscripts/a23738e22c05525eb16690fd99cacd19f93b45f4d8139f7a2b3253650d6a7451.js"
  },
  {
    "id": "nom-batch-02-03",
    "title": "Слухи",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-03.docx?v=761eb12c81c0defb",
    "content": "generated/manuscripts/c52273871661601765df5d8b90dc82690dadd99365b4daeac2c7da350b6db41f.js"
  },
  {
    "id": "nom-batch-02-04",
    "title": "Необычная находка",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-04.docx?v=45b0c906af84cc8e",
    "content": "generated/manuscripts/619ebeed2b5dba0de95d6a6c01ea8f7e4040272f5a9c80c3ad14efa036b2503e.js"
  },
  {
    "id": "nom-batch-02-05",
    "title": "Старинная поговорка",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-05.docx?v=2aefb4edf5f42327",
    "content": "generated/manuscripts/606c782eef593d18a3b212bf0f7eb7842d137fa7c5622d3208e1f27d15dae208.js"
  },
  {
    "id": "nom-batch-02-06",
    "title": "Сообщение администрации",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-06.docx?v=ae5ea0474a1855f8",
    "content": "generated/manuscripts/0578c9336a3bbf0dc9b1080e92ba628ef12231cbdeb7e5093a66396146ae5898.js"
  },
  {
    "id": "nom-batch-02-07",
    "title": "Слух о странниках",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-07.docx?v=90e24dceed06b052",
    "content": "generated/manuscripts/4e4acedef807244e0ebd5aa4eba70ff634a6796acf1a61926a77b89ac25b5a65.js"
  },
  {
    "id": "nom-batch-02-08",
    "title": "Необычная находка",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-08.docx?v=002d499961e25b1a",
    "content": "generated/manuscripts/a34cc0f45e149ef125487cda6ccdc1ebe378ac2535bbde716d31798812a72635.js"
  },
  {
    "id": "nom-batch-02-09",
    "title": "Совет путешественнику",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-09.docx?v=be11ee0d01ba3251",
    "content": "generated/manuscripts/33a1c25bcb981a7e8294a57e6fe683ed272700572ca4468e0ab29bd4cf1be2c0.js"
  },
  {
    "id": "nom-batch-02-10",
    "title": "Сообщение об ошибке",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-10.docx?v=1e277253e66f2a06",
    "content": "generated/manuscripts/4cbca624e6689467ff8bc1aff89b85d8fcb15aaf6b894d06432036d7bd0f3fea.js"
  },
  {
    "id": "nom-batch-02-11",
    "title": "Из записей неизвестного автора",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-11.docx?v=185a7de8767fecf0",
    "content": "generated/manuscripts/79ddabb0cc1b05948d1d0f5920f52b4ad5b48c626c50d7c242f189263211ff50.js"
  },
  {
    "id": "nom-batch-02-12",
    "title": "Напоминание",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-12.docx?v=f193dddf41fabf63",
    "content": "generated/manuscripts/f9f6238b70fdafef334e3807f5611b33eafdb15429329878af8861f91473282b.js"
  },
  {
    "id": "nom-batch-02-13",
    "title": "Объявление",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-13.docx?v=6b7a65569c19ca29",
    "content": "generated/manuscripts/9dad5fd5abdf3ead36e49ca7c369dd43e35369c153eedac2c1ba533110c1432c.js"
  },
  {
    "id": "nom-batch-02-14",
    "title": "Заметка на полях",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-14.docx?v=4b2e68a78d4b7e3b",
    "content": "generated/manuscripts/f90fcbda91fb356f47d873c196ab8a78b0a62c4bdebed80051568b39ecddc406.js"
  },
  {
    "id": "nom-batch-02-15",
    "title": "Необычная находка",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-15.docx?v=e08f2b5eab3766fc",
    "content": "generated/manuscripts/ce36ac435ab4e57ed1f369d8459a429153434c6683a2afbf517ee703b4f7fa41.js"
  },
  {
    "id": "nom-batch-02-16",
    "title": "Народное суеверие",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-16.docx?v=68eed287d6056053",
    "content": "generated/manuscripts/5aecb7f2183ba27c59f53e196b2f13a05cf8f4d05871e3c70b23ee16b0bf3ade.js"
  },
  {
    "id": "nom-batch-02-17",
    "title": "Сообщение администрации",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-17.docx?v=0133af26b9b97742",
    "content": "generated/manuscripts/3db9a11ed3445f012f49580143c050657a155ad289cf2624dda67f45d20d053d.js"
  },
  {
    "id": "nom-batch-02-18",
    "title": "Заметка путешественника",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-18.docx?v=8ada8a07e371c837",
    "content": "generated/manuscripts/0545082c580f8312d28f1e8bc26e918427f1ab154df672fff7c5064813653caa.js"
  },
  {
    "id": "nom-batch-02-19",
    "title": "Странное наблюдение",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-19.docx?v=cde8e990a0f74298",
    "content": "generated/manuscripts/9d1d50ef69de255141820093e9fc218e1e66b38928428695b6e199371c7203e1.js"
  },
  {
    "id": "nom-batch-02-20",
    "title": "Необычная находка",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-20.docx?v=8e5ee31427c92f2c",
    "content": "generated/manuscripts/2789ec4db5283dc86f949ec8ae346d0ed1fe7cde5af62f844363d4a89b3c74b7.js"
  },
  {
    "id": "nom-batch-02-21",
    "title": "Совет начинающему путешественнику",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-21.docx?v=2d8ce2a46ce181f2",
    "content": "generated/manuscripts/c6d1bb30fbb010a549f910d460c6866fc904adfb670a567ecfed1440174f45de.js"
  },
  {
    "id": "nom-batch-02-22",
    "title": "Объявление администрации",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-22.docx?v=d0db3e3cde3f5f10",
    "content": "generated/manuscripts/4896237fc8587807f22814caffec8f9a04085b130e8ebc5965d21c1047f6973b.js"
  },
  {
    "id": "nom-batch-02-23",
    "title": "Слухи",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-23.docx?v=ec48d03ebaab0cee",
    "content": "generated/manuscripts/d5831a60f34f85d002f1ec4838f6e3413d39aac80dab79f07422d2e377e2bded.js"
  },
  {
    "id": "nom-batch-02-24",
    "title": "Необычная находка",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-24.docx?v=72997b9f9ac9205f",
    "content": "generated/manuscripts/2ab1ba607ce61bb091dd5186b18eb06a5d300cdd353f84fb8769ad466f7d24ab.js"
  },
  {
    "id": "nom-batch-02-25",
    "title": "Напоминание",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-25.docx?v=066e65d01e39e7dc",
    "content": "generated/manuscripts/d446ed2b7470cf72d34b338b485a5dc86dc38343f0af5ede0107735027ddf644.js"
  },
  {
    "id": "nom-batch-02-26",
    "title": "Из старого письма",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-26.docx?v=1350a5e85d67b966",
    "content": "generated/manuscripts/b8c37f7ab3cc557c0f323136bca65897fb6b8a35d2f468034e7a5cc7fe631d4e.js"
  },
  {
    "id": "nom-batch-02-27",
    "title": "Старинное поверье",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-27.docx?v=12602440ee755f9b",
    "content": "generated/manuscripts/96ca9ff7c3993fad0313279d0a20b7c5a002d59a04266cb2f0de422b6fb2469c.js"
  },
  {
    "id": "nom-batch-02-28",
    "title": "Необычная находка",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-28.docx?v=7cd112a2abc8d95e",
    "content": "generated/manuscripts/650ff9e770800bca1d227183947c4e49d4059ef70e61626ce3116690abeda2ab.js"
  },
  {
    "id": "nom-batch-02-29",
    "title": "Сообщение администрации",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-29.docx?v=e65129623f6d19b4",
    "content": "generated/manuscripts/0b58ffa0bdb88641f25693abe384edd54548758db0df3d7cb9cc746a4110d0bf.js"
  },
  {
    "id": "nom-batch-02-30",
    "title": "Напоминание",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-30.docx?v=82acd6b006ef5e99",
    "content": "generated/manuscripts/55182f6f354f7ca13b91166d67d4f6056230ea477bf1c2bbc0fe9487d0b86227.js"
  },
  {
    "id": "nom-batch-02-31",
    "title": "Маленькая записка",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-31.docx?v=23ef7634c2013089",
    "content": "generated/manuscripts/760b0b49d55b6481a38ee5bb51fd5a830e862253c13fe4c60d7f9f2a97a887b6.js"
  },
  {
    "id": "nom-batch-02-32",
    "title": "Критический успех",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-32.docx?v=503d1f552b55848c",
    "content": "generated/manuscripts/9a1969fe0dcdeba51a27fa8d9b0e62b02755378ff6ebd01651ff7c927005629c.js"
  },
  {
    "id": "nom-batch-02-33",
    "title": "Благословение",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-33.docx?v=987e5cc4d5b13d37",
    "content": "generated/manuscripts/87628bf590976805e0226ea90f503e2c64efac9adc1c44d6cd414ac2e5550e07.js"
  },
  {
    "id": "nom-batch-02-34",
    "title": "Сообщение администрации",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-34.docx?v=b60864ac4d683731",
    "content": "generated/manuscripts/fc7477ace433d4923847991d5d58d3d3327e1416c80ae1b1c0ee94fd346d0f37.js"
  },
  {
    "id": "nom-batch-02-35",
    "title": "Необычная находка",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-35.docx?v=51e0ccee9c9b6e16",
    "content": "generated/manuscripts/2bac56d62ff05fac1960063b0c24b5249d0192205219cb75637acfa3c86589a9.js"
  },
  {
    "id": "nom-batch-02-36",
    "title": "Уведомление",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-36.docx?v=d2b4113c2234a486",
    "content": "generated/manuscripts/0e98eaa2b1552d3c9d3497386ce772f01e71d064d7e8ec0cb8bd22fe62a93a69.js"
  },
  {
    "id": "nom-batch-02-37",
    "title": "Незначительное достижение",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-37.docx?v=188ad86eb10f6665",
    "content": "generated/manuscripts/dee9ed0b6c44eef2869032d4980ebef9737279b980cee863941cd88785f42974.js"
  },
  {
    "id": "nom-batch-02-38",
    "title": "Напоминание",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-38.docx?v=e0878a2c7fdca19d",
    "content": "generated/manuscripts/ae14f77fb889e1bbdba6c8228bde0b4d8ba1c0ba3c2f1583524f2b05fa0a27e3.js"
  },
  {
    "id": "nom-batch-02-39",
    "title": "Заметка алхимика. Хойдский плющ",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-39.docx?v=c62a16de1033a9a1",
    "content": "generated/manuscripts/c1ba2c3d330bc09c429c3c597e7ec310498355f85b043115c8445a8dca561be2.js"
  },
  {
    "id": "nom-batch-02-40",
    "title": "Заметка алхимика. Жабья трава",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-40.docx?v=9fa6abedfde982fb",
    "content": "generated/manuscripts/d22696fa39a92152c6fafb6270fa52af367ed05432777a11b8dc9935ca290ef7.js"
  },
  {
    "id": "nom-batch-02-41",
    "title": "Заметка алхимика. Тяжёлый рог",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-41.docx?v=c3e65ed2c2d75449",
    "content": "generated/manuscripts/19156be19cec82e0e362b27d4bdd86a5d47445079be9817581e19d5ac91a35b8.js"
  },
  {
    "id": "nom-batch-02-42",
    "title": "Заметка алхимика. Причудливый хитин",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-42.docx?v=4b9bd9e49aa2b107",
    "content": "generated/manuscripts/e2b59f57455051c6c6e3c8fd497b7c5017715d7d076f6f72a0f54b72fc9b141f.js"
  },
  {
    "id": "nom-batch-02-43",
    "title": "Заметка алхимика. Ядро голема",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-43.docx?v=9a290efb099daf91",
    "content": "generated/manuscripts/933b65012ad2c16943c774abaa3379725ffb39c3e113a7915166797cf158d7e4.js"
  },
  {
    "id": "nom-batch-02-44",
    "title": "Заметка алхимика. Пыль фей",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-44.docx?v=3337ead4bd14fd0f",
    "content": "generated/manuscripts/f3bfa7506bb677629525cb6c9b7f0ee8a7a32bbc374e1576eddd6f5420f82f15.js"
  },
  {
    "id": "nom-batch-02-49",
    "title": "Необычная находка",
    "type": "lore",
    "path": "documents/lore/nom-batch-02-49.docx?v=944beb2feeaa958c",
    "content": "generated/manuscripts/7c2efa66bd67324600dbf9baa0b79d914aba164cf3066cb18ba15efbeca40856.js"
  },
  {
    "id": "nom-batch-03-01-archivist",
    "title": "Пометка архивариуса",
    "type": "lore",
    "path": "documents/lore/nom-batch-03-01-archivist.docx?v=33bbf832224e0693",
    "content": "generated/manuscripts/038010455b619f8d66f9024d7f7397069eaccb50da145f8ac48a1b4d533f8eb9.js"
  },
  {
    "id": "nom-batch-03-02-agela",
    "title": "Из частной переписки",
    "type": "lore",
    "path": "documents/lore/nom-batch-03-02-agela.docx?v=c0ad9ad72f69dcb1",
    "content": "generated/manuscripts/579b6d68a44ebf50071f3bffeea476d3c5b424e72725797daa4e0431de9dfc9d.js"
  },
  {
    "id": "nom-batch-03-03-traveler",
    "title": "Запись путешественника",
    "type": "lore",
    "path": "documents/lore/nom-batch-03-03-traveler.docx?v=2f984b2ee6b9b11d",
    "content": "generated/manuscripts/a5c213fa9c09c5143a3349dbb12d19d08a292ba8a86f4e34507f8b8bd29f559f.js"
  },
  {
    "id": "nom-batch-03-05-samples",
    "title": "Заметка исследователя",
    "type": "lore",
    "path": "documents/lore/nom-batch-03-05-samples.docx?v=d8ac070b8a1f3d20",
    "content": "generated/manuscripts/974f41dee1fa5aaa4671c9382ba5112a2daee8ee949d9a89b390d9a57651ec7b.js"
  },
  {
    "id": "nom-batch-03-06-conversation",
    "title": "Подслушанный разговор",
    "type": "lore",
    "path": "documents/lore/nom-batch-03-06-conversation.docx?v=a078f1150e6b023d",
    "content": "generated/manuscripts/476b8fc7fe185211cc8b66cda156f739de17f3de0d163b94e63e32dae1ad1c17.js"
  },
  {
    "id": "nom-batch-03-07-memory",
    "title": "Из старой описи академической библиотеки",
    "type": "lore",
    "path": "documents/lore/nom-batch-03-07-memory.docx?v=d3c72fbe7038e937",
    "content": "generated/manuscripts/44fa2c250e3552cec9db32ce71a32cc7b02412be359d4171067ae94da7365d67.js"
  },
  {
    "id": "nom-batch-03-08-sources",
    "title": "Заметка на полях исторического труда",
    "type": "lore",
    "path": "documents/lore/nom-batch-03-08-sources.docx?v=15d2c36e32ee0b50",
    "content": "generated/manuscripts/5792a97f1b97919e4999cf577f1e552104b51ba13222b3d405b663e56d668425.js"
  },
  {
    "id": "nom-batch-03-09-monsters",
    "title": "Из дневника наблюдений",
    "type": "lore",
    "path": "documents/lore/nom-batch-03-09-monsters.docx?v=baa13bc5f147efd9",
    "content": "generated/manuscripts/ee73144515cc56245fdf64982b5231a8b3237e0bc6f782d0213c4e7f9bc93700.js"
  },
  {
    "id": "nom-batch-03-10-prayer",
    "title": "Запись неизвестного автора",
    "type": "lore",
    "path": "documents/lore/nom-batch-03-10-prayer.docx?v=0288ef3762ab40bd",
    "content": "generated/manuscripts/7f3451c195d57378a066f6d4ce6365d85a15d0a8e6799b8c29df2f79075103df.js"
  },
  {
    "id": "nom-batch-03-11-patron",
    "title": "Обрывок письма",
    "type": "lore",
    "path": "documents/lore/nom-batch-03-11-patron.docx?v=453fa4ec4c6fa8cd",
    "content": "generated/manuscripts/037c96f184d9bb5fceb6401e1a09ad1af7de45316629acae67af2a1af7f72945.js"
  },
  {
    "id": "nom-batch-03-13-forgotten-god",
    "title": "Вопрос, оставленный на полях",
    "type": "lore",
    "path": "documents/lore/nom-batch-03-13-forgotten-god.docx?v=4e7dc9a4bb5c94b8",
    "content": "generated/manuscripts/333dff8349b382ebfffb868cfe6d2af25d8d5a2da85ca486b5a049e72bec3d0b.js"
  },
  {
    "id": "nom-batch-03-14-mana-field",
    "title": "Из журнала наблюдений за планарными явлениями",
    "type": "lore",
    "path": "documents/lore/nom-batch-03-14-mana-field.docx?v=433fd9a2c9128b5a",
    "content": "generated/manuscripts/f5f8eb07c670de108375ef3a6141b14b80cbd692e864a9fc57d7192adee1b8bb.js"
  },
  {
    "id": "nom-batch-03-15-law",
    "title": "Обрывок старой рукописи",
    "type": "lore",
    "path": "documents/lore/nom-batch-03-15-law.docx?v=4e176169fd4533a4",
    "content": "generated/manuscripts/05ddf110af57263c4163952fbc3c861a8d794161df71e5465bd3f0042515f4c0.js"
  },
  {
    "id": "plan-selii(1)",
    "title": "Небольшой рисунок",
    "type": "lore",
    "path": "documents/lore/plan-selii%281%29.docx?v=5f8acf4b9e5d6028",
    "content": "generated/manuscripts/d736968132626aceb9c7f4e563052646c619437defdf64631d8ac01fbf326ad8.js"
  },
  {
    "id": "promyshlennyy-veter",
    "title": "Промышленный ветер",
    "type": "lore",
    "path": "documents/lore/promyshlennyy-veter.docx?v=23a3b87cc23c0de6",
    "content": "generated/manuscripts/7f85145b7fb46c2a5207c35885a9bcdf4709bce17fe0d7ad9648ae16269bd607.js"
  },
  {
    "id": "spyachkanord",
    "title": "Как совомедведь на зиму спать укладывался",
    "type": "lore",
    "path": "documents/lore/spyachkanord.docx?v=67e53121a0309031",
    "content": "generated/manuscripts/7e340a7f06d68c8c2538cdf9230031d82d6f839f226af6127f863664a674aeb2.js"
  },
  {
    "id": "staraya-istoriya-u-kostra",
    "title": "Старая история у костра",
    "type": "lore",
    "path": "documents/lore/staraya-istoriya-u-kostra.docx?v=476466149033408c",
    "content": "generated/manuscripts/3cb92891edbcb147a5288722f3186e155e737dcbcf102cb3980ac8e1dd81086d.js"
  },
  {
    "id": "til-and-mirror-pond(2)",
    "title": "Тиль и зеркальный пруд",
    "type": "lore",
    "path": "documents/lore/til-and-mirror-pond%282%29.docx?v=58084b6f6c47ae2a",
    "content": "generated/manuscripts/9330dafb76e2e9a2b2fbf74bd1b8dc78a6da09bba50c0c6a53a98a144f921f32.js"
  },
  {
    "id": "ustalost-i-nebo",
    "title": "Усталость и небо",
    "type": "lore",
    "path": "documents/lore/ustalost-i-nebo.docx?v=6706184e8650989f",
    "content": "generated/manuscripts/4c08e97b040c0e99e96ab98c17886558a682471b61ccbfd285247c8a6b946d31.js"
  },
  {
    "id": "Бруман'ярд. Между камнем и морем",
    "title": "Бруман'ярд. Между камнем и морем",
    "type": "lore",
    "path": "documents/lore/%D0%91%D1%80%D1%83%D0%BC%D0%B0%D0%BD%27%D1%8F%D1%80%D0%B4.%20%D0%9C%D0%B5%D0%B6%D0%B4%D1%83%20%D0%BA%D0%B0%D0%BC%D0%BD%D0%B5%D0%BC%20%D0%B8%20%D0%BC%D0%BE%D1%80%D0%B5%D0%BC.docx?v=eccbea3a20acbbf7",
    "content": "generated/manuscripts/e29c8ce0b82a61b80a73c9aa1b368a797c55d8c4aa9c06260556c84416d8d4d6.js"
  },
  {
    "id": "Вестник Селии. Возвращение Звенящего",
    "title": "Вестник Селии. Возвращение Звенящего",
    "type": "lore",
    "path": "documents/lore/%D0%92%D0%B5%D1%81%D1%82%D0%BD%D0%B8%D0%BA%20%D0%A1%D0%B5%D0%BB%D0%B8%D0%B8.%20%D0%92%D0%BE%D0%B7%D0%B2%D1%80%D0%B0%D1%89%D0%B5%D0%BD%D0%B8%D0%B5%20%D0%97%D0%B2%D0%B5%D0%BD%D1%8F%D1%89%D0%B5%D0%B3%D0%BE.docx?v=63128a7223296056",
    "content": "generated/manuscripts/325f6670dbc3742cec9097ef3a7a62382a7ff200b3b2cb57bb75610850044173.js"
  },
  {
    "id": "Вестник Селии. Новое ремесло или временное явление",
    "title": "Вестник Селии. Новое ремесло или временное явление?",
    "type": "lore",
    "path": "documents/lore/%D0%92%D0%B5%D1%81%D1%82%D0%BD%D0%B8%D0%BA%20%D0%A1%D0%B5%D0%BB%D0%B8%D0%B8.%20%D0%9D%D0%BE%D0%B2%D0%BE%D0%B5%20%D1%80%D0%B5%D0%BC%D0%B5%D1%81%D0%BB%D0%BE%20%D0%B8%D0%BB%D0%B8%20%D0%B2%D1%80%D0%B5%D0%BC%D0%B5%D0%BD%D0%BD%D0%BE%D0%B5%20%D1%8F%D0%B2%D0%BB%D0%B5%D0%BD%D0%B8%D0%B5.docx?v=6dd54212a1b2562b",
    "content": "generated/manuscripts/1943ba6f5b2e10c993eea3b5ee0c0fdc36f69374c63c8449558f78c1d9fc8d2c.js"
  },
  {
    "id": "Вестник Селии",
    "title": "Вестник Селии",
    "type": "lore",
    "path": "documents/lore/%D0%92%D0%B5%D1%81%D1%82%D0%BD%D0%B8%D0%BA%20%D0%A1%D0%B5%D0%BB%D0%B8%D0%B8.docx?v=27e7d39490007443",
    "content": "generated/manuscripts/b2b60c5e4ea5ef79408f400deb626a2384b10947b8ed0441d14fbb467bef6078.js"
  },
  {
    "id": "Восемь столетий мира",
    "title": "Восемь столетий мира",
    "type": "lore",
    "path": "documents/lore/%D0%92%D0%BE%D1%81%D0%B5%D0%BC%D1%8C%20%D1%81%D1%82%D0%BE%D0%BB%D0%B5%D1%82%D0%B8%D0%B9%20%D0%BC%D0%B8%D1%80%D0%B0.docx?v=54463fdfb1ca5ab0",
    "content": "generated/manuscripts/95b61264fd87527815f12a662c084c71447795c3e3df06403b8b5d43918da2d7.js"
  },
  {
    "id": "Восхождение Этзеля",
    "title": "Восхождение Этзеля",
    "type": "lore",
    "path": "documents/lore/%D0%92%D0%BE%D1%81%D1%85%D0%BE%D0%B6%D0%B4%D0%B5%D0%BD%D0%B8%D0%B5%20%D0%AD%D1%82%D0%B7%D0%B5%D0%BB%D1%8F.docx?v=54418562a7d1c1ab",
    "content": "generated/manuscripts/4e04a27444609683bbb6ac699f651ce111e9c96cb81e573c1bc62d9b0de5c9cd.js"
  },
  {
    "id": "География невозможного",
    "title": "География невозможного",
    "type": "lore",
    "path": "documents/lore/%D0%93%D0%B5%D0%BE%D0%B3%D1%80%D0%B0%D1%84%D0%B8%D1%8F%20%D0%BD%D0%B5%D0%B2%D0%BE%D0%B7%D0%BC%D0%BE%D0%B6%D0%BD%D0%BE%D0%B3%D0%BE.docx?v=8497a1f0f3c8b5e5",
    "content": "generated/manuscripts/178370f90e1dd0a3ce2d0fd95770b3b0e114bc4b60e15bdbfc85e2b8118d19e2.js"
  },
  {
    "id": "Город без правителей",
    "title": "Город без правителей",
    "type": "lore",
    "path": "documents/lore/%D0%93%D0%BE%D1%80%D0%BE%D0%B4%20%D0%B1%D0%B5%D0%B7%20%D0%BF%D1%80%D0%B0%D0%B2%D0%B8%D1%82%D0%B5%D0%BB%D0%B5%D0%B9.docx?v=b86e5bc2fec17d88",
    "content": "generated/manuscripts/93218d66598dadcad6547e47626c85e8ca98696406f174a3dbdc89d28a760e70.js"
  },
  {
    "id": "Город, которого больше нет",
    "title": "Город, которого больше нет",
    "type": "lore",
    "path": "documents/lore/%D0%93%D0%BE%D1%80%D0%BE%D0%B4%2C%20%D0%BA%D0%BE%D1%82%D0%BE%D1%80%D0%BE%D0%B3%D0%BE%20%D0%B1%D0%BE%D0%BB%D1%8C%D1%88%D0%B5%20%D0%BD%D0%B5%D1%82.docx?v=2f1e3612435085b4",
    "content": "generated/manuscripts/b1fbb3f533359baba2e993b6200e75a826f6171084ebe2abd1a4bc315484a272.js"
  },
  {
    "id": "Жалобы жителей Селии",
    "title": "Жалобы жителей Селии",
    "type": "lore",
    "path": "documents/lore/%D0%96%D0%B0%D0%BB%D0%BE%D0%B1%D1%8B%20%D0%B6%D0%B8%D1%82%D0%B5%D0%BB%D0%B5%D0%B9%20%D0%A1%D0%B5%D0%BB%D0%B8%D0%B8.docx?v=213e4ecff4a80e56",
    "content": "generated/manuscripts/f7299ee6f7dac2ec8204a0c76850e45b6f2123b1c65140d0b522dcfdba4c9588.js"
  },
  {
    "id": "Земля, где не наступает ночь",
    "title": "Земля, где не наступает ночь",
    "type": "lore",
    "path": "documents/lore/%D0%97%D0%B5%D0%BC%D0%BB%D1%8F%2C%20%D0%B3%D0%B4%D0%B5%20%D0%BD%D0%B5%20%D0%BD%D0%B0%D1%81%D1%82%D1%83%D0%BF%D0%B0%D0%B5%D1%82%20%D0%BD%D0%BE%D1%87%D1%8C.docx?v=2a89d4326aaf1736",
    "content": "generated/manuscripts/8ce22d8c943b00468de433c63f7179800f7d68205167e92adaeaeede0f50e903.js"
  },
  {
    "id": "Инструкция по использованию обыкновенной двери",
    "title": "Инструкция по использованию обыкновенной двери",
    "type": "lore",
    "path": "documents/lore/%D0%98%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%BF%D0%BE%20%D0%B8%D1%81%D0%BF%D0%BE%D0%BB%D1%8C%D0%B7%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D1%8E%20%D0%BE%D0%B1%D1%8B%D0%BA%D0%BD%D0%BE%D0%B2%D0%B5%D0%BD%D0%BD%D0%BE%D0%B9%20%D0%B4%D0%B2%D0%B5%D1%80%D0%B8.docx?v=d94f4378d2aeaec4",
    "content": "generated/manuscripts/6996d2012e6e24a9353b695f468b850f80687497ab465528e8726b41e21a0f92.js"
  },
  {
    "id": "Летопись о службе Авреля Лукийского",
    "title": "Летопись о службе Авреля Лукийского",
    "type": "lore",
    "path": "documents/lore/%D0%9B%D0%B5%D1%82%D0%BE%D0%BF%D0%B8%D1%81%D1%8C%20%D0%BE%20%D1%81%D0%BB%D1%83%D0%B6%D0%B1%D0%B5%20%D0%90%D0%B2%D1%80%D0%B5%D0%BB%D1%8F%20%D0%9B%D1%83%D0%BA%D0%B8%D0%B9%D1%81%D0%BA%D0%BE%D0%B3%D0%BE.docx?v=3ce0f8f55f83f8ac",
    "content": "generated/manuscripts/863a0223168d2c7706352fe3bc78de3877afe37a66b39c973c3251cf63997690.js"
  },
  {
    "id": "Магия без заклинателя",
    "title": "Магия без заклинателя",
    "type": "lore",
    "path": "documents/lore/%D0%9C%D0%B0%D0%B3%D0%B8%D1%8F%20%D0%B1%D0%B5%D0%B7%20%D0%B7%D0%B0%D0%BA%D0%BB%D0%B8%D0%BD%D0%B0%D1%82%D0%B5%D0%BB%D1%8F.docx?v=4d9fc49afaf9ee75",
    "content": "generated/manuscripts/c458b9b8b7a04eca85bd6b89f16b8ce6300d3e37a0f000798882befa7b1124b1.js"
  },
  {
    "id": "Мир без свидетелей",
    "title": "Мир без свидетелей",
    "type": "lore",
    "path": "documents/lore/%D0%9C%D0%B8%D1%80%20%D0%B1%D0%B5%D0%B7%20%D1%81%D0%B2%D0%B8%D0%B4%D0%B5%D1%82%D0%B5%D0%BB%D0%B5%D0%B9.docx?v=3b8bf5a345c69181",
    "content": "generated/manuscripts/8bc854acca1bcfe26ee4814d4f975b97553ce3bd4e5f44863cb787667f8faec3.js"
  },
  {
    "id": "Молитвы без ответа",
    "title": "Молитвы без ответа",
    "type": "lore",
    "path": "documents/lore/%D0%9C%D0%BE%D0%BB%D0%B8%D1%82%D0%B2%D1%8B%20%D0%B1%D0%B5%D0%B7%20%D0%BE%D1%82%D0%B2%D0%B5%D1%82%D0%B0.docx?v=e8b232ea46d6823c",
    "content": "generated/manuscripts/ab177672b138582aa1b73da3697447d4b91d16f32f7137afeb3943fa0dcf633e.js"
  },
  {
    "id": "Наблюдения за Белым залом",
    "title": "Наблюдения за Белым залом",
    "type": "lore",
    "path": "documents/lore/%D0%9D%D0%B0%D0%B1%D0%BB%D1%8E%D0%B4%D0%B5%D0%BD%D0%B8%D1%8F%20%D0%B7%D0%B0%20%D0%91%D0%B5%D0%BB%D1%8B%D0%BC%20%D0%B7%D0%B0%D0%BB%D0%BE%D0%BC.docx?v=1580e1753b0839a1",
    "content": "generated/manuscripts/36494f75b33b28d19fbe3dfcd0fd5af75023b812c1db4dc09e36856965a4f4f8.js"
  },
  {
    "id": "О божественных владениях",
    "title": "О божественных владениях",
    "type": "lore",
    "path": "documents/lore/%D0%9E%20%D0%B1%D0%BE%D0%B6%D0%B5%D1%81%D1%82%D0%B2%D0%B5%D0%BD%D0%BD%D1%8B%D1%85%20%D0%B2%D0%BB%D0%B0%D0%B4%D0%B5%D0%BD%D0%B8%D1%8F%D1%85.docx?v=b4bc374b8b93bdcb",
    "content": "generated/manuscripts/119b1cbac5843d53c708ce8a0e4b50a88c41668ac3eb430d212c168b9d62ce37.js"
  },
  {
    "id": "О достоверности записей Вавилонской библиотеки",
    "title": "О достоверности записей Вавилонской библиотеки",
    "type": "lore",
    "path": "documents/lore/%D0%9E%20%D0%B4%D0%BE%D1%81%D1%82%D0%BE%D0%B2%D0%B5%D1%80%D0%BD%D0%BE%D1%81%D1%82%D0%B8%20%D0%B7%D0%B0%D0%BF%D0%B8%D1%81%D0%B5%D0%B9%20%D0%92%D0%B0%D0%B2%D0%B8%D0%BB%D0%BE%D0%BD%D1%81%D0%BA%D0%BE%D0%B9%20%D0%B1%D0%B8%D0%B1%D0%BB%D0%B8%D0%BE%D1%82%D0%B5%D0%BA%D0%B8.docx?v=7962a0f69fb3fd2f",
    "content": "generated/manuscripts/b0b3eba0714afa4afa3ef51f69278b61c2269e2768616c76a9c8e9ca10f051ef.js"
  },
  {
    "id": "О пересмотре судебных полномочий",
    "title": "О пересмотре судебных полномочий",
    "type": "lore",
    "path": "documents/lore/%D0%9E%20%D0%BF%D0%B5%D1%80%D0%B5%D1%81%D0%BC%D0%BE%D1%82%D1%80%D0%B5%20%D1%81%D1%83%D0%B4%D0%B5%D0%B1%D0%BD%D1%8B%D1%85%20%D0%BF%D0%BE%D0%BB%D0%BD%D0%BE%D0%BC%D0%BE%D1%87%D0%B8%D0%B9.docx?v=d78a06d38cc5f55c",
    "content": "generated/manuscripts/b92f4f6cd26ab265d85abcec9ad38d65bd50038ee529ade6a62b6a7ea9ab9f7e.js"
  },
  {
    "id": "О пределах воскрешения",
    "title": "О пределах воскрешения",
    "type": "lore",
    "path": "documents/lore/%D0%9E%20%D0%BF%D1%80%D0%B5%D0%B4%D0%B5%D0%BB%D0%B0%D1%85%20%D0%B2%D0%BE%D1%81%D0%BA%D1%80%D0%B5%D1%88%D0%B5%D0%BD%D0%B8%D1%8F.docx?v=be9c37cc8f5a088f",
    "content": "generated/manuscripts/ecfcfcecabdb978fccef02c78445c732bea86cde5b68817c96699f8a362a6df0.js"
  },
  {
    "id": "О природе магических артефактов",
    "title": "О природе магических артефактов",
    "type": "lore",
    "path": "documents/lore/%D0%9E%20%D0%BF%D1%80%D0%B8%D1%80%D0%BE%D0%B4%D0%B5%20%D0%BC%D0%B0%D0%B3%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D1%85%20%D0%B0%D1%80%D1%82%D0%B5%D1%84%D0%B0%D0%BA%D1%82%D0%BE%D0%B2.docx?v=819c9e2fd5579c66",
    "content": "generated/manuscripts/ca1a994da14a129eb7454a739272f9012ea90e71e4e350af21967c52a97ff139.js"
  },
  {
    "id": "О происхождении генази",
    "title": "О происхождении генази",
    "type": "lore",
    "path": "documents/lore/%D0%9E%20%D0%BF%D1%80%D0%BE%D0%B8%D1%81%D1%85%D0%BE%D0%B6%D0%B4%D0%B5%D0%BD%D0%B8%D0%B8%20%D0%B3%D0%B5%D0%BD%D0%B0%D0%B7%D0%B8.docx?v=ce71d5c2f5e413e6",
    "content": "generated/manuscripts/de2784266689eab0eb2d81ea28e5027a9b82d39c90fea958fdb3bf25acb65f28.js"
  },
  {
    "id": "О происшествиях в приграничных областях",
    "title": "О происшествиях в приграничных областях",
    "type": "lore",
    "path": "documents/lore/%D0%9E%20%D0%BF%D1%80%D0%BE%D0%B8%D1%81%D1%88%D0%B5%D1%81%D1%82%D0%B2%D0%B8%D1%8F%D1%85%20%D0%B2%20%D0%BF%D1%80%D0%B8%D0%B3%D1%80%D0%B0%D0%BD%D0%B8%D1%87%D0%BD%D1%8B%D1%85%20%D0%BE%D0%B1%D0%BB%D0%B0%D1%81%D1%82%D1%8F%D1%85.docx?v=ec0a50b7721036b9",
    "content": "generated/manuscripts/b8c70a43ff13b59db0cfb126e4c131dbcffa7ad876d7b0c39638484492e4fbc1.js"
  },
  {
    "id": "О смешанных поселениях",
    "title": "О смешанных поселениях",
    "type": "lore",
    "path": "documents/lore/%D0%9E%20%D1%81%D0%BC%D0%B5%D1%88%D0%B0%D0%BD%D0%BD%D1%8B%D1%85%20%D0%BF%D0%BE%D1%81%D0%B5%D0%BB%D0%B5%D0%BD%D0%B8%D1%8F%D1%85.docx?v=3d8664b5ff53d198",
    "content": "generated/manuscripts/1a46459c7a738e5c4903aea8b595ce60114080648fb973769c5a656fb90d5ec5.js"
  },
  {
    "id": "О союзе сумерек и покоя",
    "title": "О союзе сумерек и покоя",
    "type": "lore",
    "path": "documents/lore/%D0%9E%20%D1%81%D0%BE%D1%8E%D0%B7%D0%B5%20%D1%81%D1%83%D0%BC%D0%B5%D1%80%D0%B5%D0%BA%20%D0%B8%20%D0%BF%D0%BE%D0%BA%D0%BE%D1%8F.docx?v=9990e4dd4aa749de",
    "content": "generated/manuscripts/98fddd05e37691bdd42798dbaf7a86a5ea4bcf4d06512fb0e6f9660f659de966.js"
  },
  {
    "id": "О торговце и трёх магах",
    "title": "О торговце и трёх магах",
    "type": "lore",
    "path": "documents/lore/%D0%9E%20%D1%82%D0%BE%D1%80%D0%B3%D0%BE%D0%B2%D1%86%D0%B5%20%D0%B8%20%D1%82%D1%80%D1%91%D1%85%20%D0%BC%D0%B0%D0%B3%D0%B0%D1%85.docx?v=923f23388d6e7946",
    "content": "generated/manuscripts/07c679a49a3660169b2eb317a5ef75f8eb8f5c41941cefff85ae9d904bbe559b.js"
  },
  {
    "id": "Об именах южных народов",
    "title": "Об именах южных народов",
    "type": "lore",
    "path": "documents/lore/%D0%9E%D0%B1%20%D0%B8%D0%BC%D0%B5%D0%BD%D0%B0%D1%85%20%D1%8E%D0%B6%D0%BD%D1%8B%D1%85%20%D0%BD%D0%B0%D1%80%D0%BE%D0%B4%D0%BE%D0%B2.docx?v=a8d916c959dc4ce7",
    "content": "generated/manuscripts/1cebf739f1038fc6a8d2b0bd0eda5bbe16f7f01d9023c3211ef7e92256f18183.js"
  },
  {
    "id": "Опись имущества покойного мага",
    "title": "Опись имущества покойного мага",
    "type": "lore",
    "path": "documents/lore/%D0%9E%D0%BF%D0%B8%D1%81%D1%8C%20%D0%B8%D0%BC%D1%83%D1%89%D0%B5%D1%81%D1%82%D0%B2%D0%B0%20%D0%BF%D0%BE%D0%BA%D0%BE%D0%B9%D0%BD%D0%BE%D0%B3%D0%BE%20%D0%BC%D0%B0%D0%B3%D0%B0.docx?v=af9379d2c47e875d",
    "content": "generated/manuscripts/e1360ea7151917b263ca5785496e296faedcb33685f4f00f6f358fdb505d0137.js"
  },
  {
    "id": "Перечень изъятых из обращения изданий",
    "title": "Перечень изъятых из обращения изданий",
    "type": "lore",
    "path": "documents/lore/%D0%9F%D0%B5%D1%80%D0%B5%D1%87%D0%B5%D0%BD%D1%8C%20%D0%B8%D0%B7%D1%8A%D1%8F%D1%82%D1%8B%D1%85%20%D0%B8%D0%B7%20%D0%BE%D0%B1%D1%80%D0%B0%D1%89%D0%B5%D0%BD%D0%B8%D1%8F%20%D0%B8%D0%B7%D0%B4%D0%B0%D0%BD%D0%B8%D0%B9.docx?v=a17cb16aa1286b4a",
    "content": "generated/manuscripts/cb7287ebc8ce0bcedf0a7599b0b605270d2a667d7b91da13acf4c7aed88b4d91.js"
  },
  {
    "id": "Перечень приобретений придворной мастерской",
    "title": "Перечень приобретений придворной мастерской",
    "type": "lore",
    "path": "documents/lore/%D0%9F%D0%B5%D1%80%D0%B5%D1%87%D0%B5%D0%BD%D1%8C%20%D0%BF%D1%80%D0%B8%D0%BE%D0%B1%D1%80%D0%B5%D1%82%D0%B5%D0%BD%D0%B8%D0%B9%20%D0%BF%D1%80%D0%B8%D0%B4%D0%B2%D0%BE%D1%80%D0%BD%D0%BE%D0%B9%20%D0%BC%D0%B0%D1%81%D1%82%D0%B5%D1%80%D1%81%D0%BA%D0%BE%D0%B9.docx?v=97d6717647e4f42b",
    "content": "generated/manuscripts/a8921773dfb6e684d16a2d518386c23eaec2b8e4ae48eb1b1c3c38fef84afc02.js"
  },
  {
    "id": "По ту сторону сумерек",
    "title": "По ту сторону сумерек",
    "type": "lore",
    "path": "documents/lore/%D0%9F%D0%BE%20%D1%82%D1%83%20%D1%81%D1%82%D0%BE%D1%80%D0%BE%D0%BD%D1%83%20%D1%81%D1%83%D0%BC%D0%B5%D1%80%D0%B5%D0%BA.docx?v=29d8aba727e5ac29",
    "content": "generated/manuscripts/d72e7727d804b569cfc6a7800a45fd62e4f5d674feda7dbdcd51f13527fc93f5.js"
  },
  {
    "id": "Последние корабли",
    "title": "Последние корабли",
    "type": "lore",
    "path": "documents/lore/%D0%9F%D0%BE%D1%81%D0%BB%D0%B5%D0%B4%D0%BD%D0%B8%D0%B5%20%D0%BA%D0%BE%D1%80%D0%B0%D0%B1%D0%BB%D0%B8.docx?v=2c6c81f4509ad47a",
    "content": "generated/manuscripts/c9484d7d377deff221a46dc79fcf5cd1b257f1533d727df6a2e2e408304048ac.js"
  },
  {
    "id": "Право гостя",
    "title": "Право гостя",
    "type": "lore",
    "path": "documents/lore/%D0%9F%D1%80%D0%B0%D0%B2%D0%BE%20%D0%B3%D0%BE%D1%81%D1%82%D1%8F.docx?v=b77c811cf97b6bca",
    "content": "generated/manuscripts/2ced3c3cf6bd54cd3fb89dd9cbd6a5f9f047d4eeb28da818164180807e697ea7.js"
  },
  {
    "id": "Природа без наблюдателя",
    "title": "Природа без наблюдателя",
    "type": "lore",
    "path": "documents/lore/%D0%9F%D1%80%D0%B8%D1%80%D0%BE%D0%B4%D0%B0%20%D0%B1%D0%B5%D0%B7%20%D0%BD%D0%B0%D0%B1%D0%BB%D1%8E%D0%B4%D0%B0%D1%82%D0%B5%D0%BB%D1%8F.docx?v=f249e02beb488ed5",
    "content": "generated/manuscripts/960c2989befbfdd00f1d767ae84b6fba1dfe87f14f405ead96d05845a6dcb0b8.js"
  },
  {
    "id": "Пророчество",
    "title": "Пророчество",
    "type": "lore",
    "path": "documents/lore/%D0%9F%D1%80%D0%BE%D1%80%D0%BE%D1%87%D0%B5%D1%81%D1%82%D0%B2%D0%BE.docx?v=24b0d887383b8165",
    "content": "generated/manuscripts/e008e540a0bc10b0c38404df26041e3749a0946f57a27b7f7b3f1b4ba360d6b0.js"
  },
  {
    "id": "Разум вне привычной формы",
    "title": "Разум вне привычной формы",
    "type": "lore",
    "path": "documents/lore/%D0%A0%D0%B0%D0%B7%D1%83%D0%BC%20%D0%B2%D0%BD%D0%B5%20%D0%BF%D1%80%D0%B8%D0%B2%D1%8B%D1%87%D0%BD%D0%BE%D0%B9%20%D1%84%D0%BE%D1%80%D0%BC%D1%8B.docx?v=8bdebec56a487a93",
    "content": "generated/manuscripts/f628264c707bbdcdff91a6d3f4439c01c873ff842249d64df5dc6c693f2fc680.js"
  },
  {
    "id": "Ремесло мироздания",
    "title": "Ремесло мироздания",
    "type": "lore",
    "path": "documents/lore/%D0%A0%D0%B5%D0%BC%D0%B5%D1%81%D0%BB%D0%BE%20%D0%BC%D0%B8%D1%80%D0%BE%D0%B7%D0%B4%D0%B0%D0%BD%D0%B8%D1%8F.docx?v=1663b67ed585db1e",
    "content": "generated/manuscripts/5f7addbb976c6a2618e8b0ca4c64287678b5c2f98f368e0855dc371986fdec30.js"
  },
  {
    "id": "Рисунок2",
    "title": "Небольщой рисунок",
    "type": "lore",
    "path": "documents/lore/%D0%A0%D0%B8%D1%81%D1%83%D0%BD%D0%BE%D0%BA2.docx?v=41e3165541808dbc",
    "content": "generated/manuscripts/de9b3edd4a3070709d007c032c25de68026ec4695efc23fb151e105410540982.js"
  },
  {
    "id": "Роос_анатомия",
    "title": "Почему каждый некромант обязан знать анатомию",
    "type": "lore",
    "path": "documents/lore/%D0%A0%D0%BE%D0%BE%D1%81_%D0%B0%D0%BD%D0%B0%D1%82%D0%BE%D0%BC%D0%B8%D1%8F.docx?v=81f642e345929797",
    "content": "generated/manuscripts/37be0d01a6c65ae3bfbcaa280e83b87e0af6970f33468089dcff05776da458ee.js"
  },
  {
    "id": "Роос_ихор",
    "title": "О природе ихора",
    "type": "lore",
    "path": "documents/lore/%D0%A0%D0%BE%D0%BE%D1%81_%D0%B8%D1%85%D0%BE%D1%80.docx?v=0185d8b497ba272d",
    "content": "generated/manuscripts/9ef451ff9ade881dfd462e6b295a74c4767582eb10f2845d8e10c115674305d8.js"
  },
  {
    "id": "Роос_физиология",
    "title": "О физиологии разумной нежити",
    "type": "lore",
    "path": "documents/lore/%D0%A0%D0%BE%D0%BE%D1%81_%D1%84%D0%B8%D0%B7%D0%B8%D0%BE%D0%BB%D0%BE%D0%B3%D0%B8%D1%8F.docx?v=b8302a9123966026",
    "content": "generated/manuscripts/c420134be7408b0904dd68664f16f7f81f56b6d759efc625b502b37835ba5aa2.js"
  },
  {
    "id": "Сорок дней в Тулаане",
    "title": "Сорок дней в Тулаане",
    "type": "lore",
    "path": "documents/lore/%D0%A1%D0%BE%D1%80%D0%BE%D0%BA%20%D0%B4%D0%BD%D0%B5%D0%B9%20%D0%B2%20%D0%A2%D1%83%D0%BB%D0%B0%D0%B0%D0%BD%D0%B5.docx?v=54384a55352eea53",
    "content": "generated/manuscripts/b6e484af7679afa61d48a57375ee03cd217156588faadb99c42e884b3d8d8886.js"
  },
  {
    "id": "Сто причин не посещать Ном",
    "title": "Сто причин не посещать Ном",
    "type": "lore",
    "path": "documents/lore/%D0%A1%D1%82%D0%BE%20%D0%BF%D1%80%D0%B8%D1%87%D0%B8%D0%BD%20%D0%BD%D0%B5%20%D0%BF%D0%BE%D1%81%D0%B5%D1%89%D0%B0%D1%82%D1%8C%20%D0%9D%D0%BE%D0%BC.docx?v=27a124a7abeb22c4",
    "content": "generated/manuscripts/b3ea71c94eecc24b1d62d8e1335d1773636dca2e1b22207054fe5bbf4cc909e5.js"
  },
  {
    "id": "Судьба пламени",
    "title": "Судьба пламени",
    "type": "lore",
    "path": "documents/lore/%D0%A1%D1%83%D0%B4%D1%8C%D0%B1%D0%B0%20%D0%BF%D0%BB%D0%B0%D0%BC%D0%B5%D0%BD%D0%B8.docx?v=4d7dcdf3b6bfe377",
    "content": "generated/manuscripts/3c4007ca9087c54a8fe5a1375d929cdcd694609ad7adf798c740da8e81263c5d.js"
  },
  {
    "id": "Третье издание свода законов",
    "title": "Третье издание свода законов",
    "type": "lore",
    "path": "documents/lore/%D0%A2%D1%80%D0%B5%D1%82%D1%8C%D0%B5%20%D0%B8%D0%B7%D0%B4%D0%B0%D0%BD%D0%B8%D0%B5%20%D1%81%D0%B2%D0%BE%D0%B4%D0%B0%20%D0%B7%D0%B0%D0%BA%D0%BE%D0%BD%D0%BE%D0%B2.docx?v=035519a9dd58bbc0",
    "content": "generated/manuscripts/aa4cb3c6c7a07bab0c880d46f84f5c725ae75800297203439b03d9950c957f9f.js"
  },
  {
    "id": "Три природы могущества",
    "title": "Три природы могущества",
    "type": "lore",
    "path": "documents/lore/%D0%A2%D1%80%D0%B8%20%D0%BF%D1%80%D0%B8%D1%80%D0%BE%D0%B4%D1%8B%20%D0%BC%D0%BE%D0%B3%D1%83%D1%89%D0%B5%D1%81%D1%82%D0%B2%D0%B0.docx?v=8ea836d6530728e5",
    "content": "generated/manuscripts/c3ba6f9d8d5e00c789037514f1fe9307441c00cffc3f27bc10e92740f3dceb85.js"
  },
  {
    "id": "Цена магической зависимости",
    "title": "Цена магической зависимости",
    "type": "lore",
    "path": "documents/lore/%D0%A6%D0%B5%D0%BD%D0%B0%20%D0%BC%D0%B0%D0%B3%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%BE%D0%B9%20%D0%B7%D0%B0%D0%B2%D0%B8%D1%81%D0%B8%D0%BC%D0%BE%D1%81%D1%82%D0%B8.docx?v=3b8b009766f4b0c3",
    "content": "generated/manuscripts/3efba8a036e628395600f2eb472aaaeaa289a03486a979f6db2771762a76ea88.js"
  },
  {
    "id": "Языки континента",
    "title": "Языки континента",
    "type": "lore",
    "path": "documents/lore/%D0%AF%D0%B7%D1%8B%D0%BA%D0%B8%20%D0%BA%D0%BE%D0%BD%D1%82%D0%B8%D0%BD%D0%B5%D0%BD%D1%82%D0%B0.docx?v=08771fceb4f5cbef",
    "content": "generated/manuscripts/9ae5b3ab9926cb39aaf4163098e077806ea2e187c4d0f8ead57c4ac02d5b3dd1.js"
  },
  {
    "id": "border",
    "title": "О природе планарных прорывов: заметка дозорного",
    "type": "kirdan",
    "path": "documents/kirdan/border.docx?v=5dabf662c27d276a",
    "content": "generated/manuscripts/753abc352a83f78e977498ca772c1056cbc8e69a5586ddabed42408199df79d9.js"
  },
  {
    "id": "Легенда великой степи1",
    "title": "Легенда великой степи",
    "type": "kirdan",
    "path": "documents/kirdan/%D0%9B%D0%B5%D0%B3%D0%B5%D0%BD%D0%B4%D0%B0%20%D0%B2%D0%B5%D0%BB%D0%B8%D0%BA%D0%BE%D0%B9%20%D1%81%D1%82%D0%B5%D0%BF%D0%B81.docx?v=a513e04d7d791fb1",
    "content": "generated/manuscripts/1247aaa004f9c9f4792e17b9eb2ed21b801e42a39244216c597b13c218a3a79f.js"
  },
  {
    "id": "Письма с эльфийской границы",
    "title": "Письма с эльфийской границы",
    "type": "kirdan",
    "path": "documents/kirdan/%D0%9F%D0%B8%D1%81%D1%8C%D0%BC%D0%B0%20%D1%81%20%D1%8D%D0%BB%D1%8C%D1%84%D0%B8%D0%B9%D1%81%D0%BA%D0%BE%D0%B9%20%D0%B3%D1%80%D0%B0%D0%BD%D0%B8%D1%86%D1%8B.docx?v=4f6573a5c6fcd208",
    "content": "generated/manuscripts/acfc54dc725f8af108b0a5adbe6c774d31c5b8ee48aa5d393381d1423fa154ff.js"
  },
  {
    "id": "Полевое наставление о планарных угрозах",
    "title": "Полевое наставление о планарных угрозах",
    "type": "kirdan",
    "path": "documents/kirdan/%D0%9F%D0%BE%D0%BB%D0%B5%D0%B2%D0%BE%D0%B5%20%D0%BD%D0%B0%D1%81%D1%82%D0%B0%D0%B2%D0%BB%D0%B5%D0%BD%D0%B8%D0%B5%20%D0%BE%20%D0%BF%D0%BB%D0%B0%D0%BD%D0%B0%D1%80%D0%BD%D1%8B%D1%85%20%D1%83%D0%B3%D1%80%D0%BE%D0%B7%D0%B0%D1%85.docx?v=60192803cc3deaf5",
    "content": "generated/manuscripts/2738e2d9f9e16880c84e8ec3de323526e43e649a59bf12e4470a6bf26125d585.js"
  },
  {
    "id": "Последний гарнизон войны",
    "title": "Последний гарнизон войны",
    "type": "kirdan",
    "path": "documents/kirdan/%D0%9F%D0%BE%D1%81%D0%BB%D0%B5%D0%B4%D0%BD%D0%B8%D0%B9%20%D0%B3%D0%B0%D1%80%D0%BD%D0%B8%D0%B7%D0%BE%D0%BD%20%D0%B2%D0%BE%D0%B9%D0%BD%D1%8B.docx?v=8a509964c5ad4526",
    "content": "generated/manuscripts/ee2197f6855a490d9d197ae1f53fc87626505ff628e61b5b257411e718196e3c.js"
  },
  {
    "id": "Ремесло походного кузнеца",
    "title": "Ремесло походного кузнеца",
    "type": "kirdan",
    "path": "documents/kirdan/%D0%A0%D0%B5%D0%BC%D0%B5%D1%81%D0%BB%D0%BE%20%D0%BF%D0%BE%D1%85%D0%BE%D0%B4%D0%BD%D0%BE%D0%B3%D0%BE%20%D0%BA%D1%83%D0%B7%D0%BD%D0%B5%D1%86%D0%B0.docx?v=a35a29166a2a9f55",
    "content": "generated/manuscripts/7c4b7b93eed46fcf0a3318b4a41da6ebb91a1813be904a554337b349e23ea404.js"
  },
  {
    "id": "Торговый реестр столицы",
    "title": "Торговый реестр столицы",
    "type": "kirdan",
    "path": "documents/kirdan/%D0%A2%D0%BE%D1%80%D0%B3%D0%BE%D0%B2%D1%8B%D0%B9%20%D1%80%D0%B5%D0%B5%D1%81%D1%82%D1%80%20%D1%81%D1%82%D0%BE%D0%BB%D0%B8%D1%86%D1%8B.docx?v=a2fe540415fa6f66",
    "content": "generated/manuscripts/1106a50e37e98a921818528e22571969f9fa3658863956e7193cce0f5595d910.js"
  },
  {
    "id": "memory",
    "title": "О достоверности воспоминаний",
    "type": "izua",
    "path": "documents/izua/memory.docx?v=d50c88211756362a",
    "content": "generated/manuscripts/5c09995e749de61845b5e8835ebf1c8caaab0de5ed1b23225ffbbd68ad9e5452.js"
  },
  {
    "id": "Легенда великой степи4",
    "title": "Легенда великой степи",
    "type": "izua",
    "path": "documents/izua/%D0%9B%D0%B5%D0%B3%D0%B5%D0%BD%D0%B4%D0%B0%20%D0%B2%D0%B5%D0%BB%D0%B8%D0%BA%D0%BE%D0%B9%20%D1%81%D1%82%D0%B5%D0%BF%D0%B84.docx?v=ffeccae3f74c7009",
    "content": "generated/manuscripts/32f8493ff0665fb7a32b2a81c0a86e117e9d57066e7a3fb23b040bc8221a34dd.js"
  },
  {
    "id": "Малые чудеса",
    "title": "Малые чудеса",
    "type": "izua",
    "path": "documents/izua/%D0%9C%D0%B0%D0%BB%D1%8B%D0%B5%20%D1%87%D1%83%D0%B4%D0%B5%D1%81%D0%B0.docx?v=0b764db5a6ed58c7",
    "content": "generated/manuscripts/701cbe943b55eb5bad30f9aa6eaf3c20c9434d6d377de22d143cad8acd5eaa83.js"
  },
  {
    "id": "Наставление молодому дворянину",
    "title": "Наставление молодому дворянину",
    "type": "izua",
    "path": "documents/izua/%D0%9D%D0%B0%D1%81%D1%82%D0%B0%D0%B2%D0%BB%D0%B5%D0%BD%D0%B8%D0%B5%20%D0%BC%D0%BE%D0%BB%D0%BE%D0%B4%D0%BE%D0%BC%D1%83%20%D0%B4%D0%B2%D0%BE%D1%80%D1%8F%D0%BD%D0%B8%D0%BD%D1%83.docx?v=d5d9a97896f0ba8d",
    "content": "generated/manuscripts/896cf32f92ea5df6039172e1c97d4283f362a4809dde943359879814b3782745.js"
  },
  {
    "id": "Переписка двух чародеев",
    "title": "Переписка двух чародеев",
    "type": "izua",
    "path": "documents/izua/%D0%9F%D0%B5%D1%80%D0%B5%D0%BF%D0%B8%D1%81%D0%BA%D0%B0%20%D0%B4%D0%B2%D1%83%D1%85%20%D1%87%D0%B0%D1%80%D0%BE%D0%B4%D0%B5%D0%B5%D0%B2.docx?v=d49bb28f04a90d90",
    "content": "generated/manuscripts/1cdcda1a2f1c84d54432f1ec2ce84a43b66f291bc4ce4f0ebdc9be0b0d8561ff.js"
  },
  {
    "id": "Почему волшебник не чародей",
    "title": "Почему волшебник не чародей",
    "type": "izua",
    "path": "documents/izua/%D0%9F%D0%BE%D1%87%D0%B5%D0%BC%D1%83%20%D0%B2%D0%BE%D0%BB%D1%88%D0%B5%D0%B1%D0%BD%D0%B8%D0%BA%20%D0%BD%D0%B5%20%D1%87%D0%B0%D1%80%D0%BE%D0%B4%D0%B5%D0%B9.docx?v=f549b269453aefe9",
    "content": "generated/manuscripts/104f766f2b8b18275a131aace59a98299980b3980024b6498d44f24b4a4d5567.js"
  },
  {
    "id": "cohort",
    "title": "О служении Тильеру",
    "type": "immit",
    "path": "documents/immit/cohort.docx?v=d87fea1a9a9ef63b",
    "content": "generated/manuscripts/7df79a09f32437141521280f342d9e2c7b4c510027a10c2f9b872fe31a01d337.js"
  },
  {
    "id": "Дневник неудачливого собирателя",
    "title": "Дневник неудачливого собирателя",
    "type": "immit",
    "path": "documents/immit/%D0%94%D0%BD%D0%B5%D0%B2%D0%BD%D0%B8%D0%BA%20%D0%BD%D0%B5%D1%83%D0%B4%D0%B0%D1%87%D0%BB%D0%B8%D0%B2%D0%BE%D0%B3%D0%BE%20%D1%81%D0%BE%D0%B1%D0%B8%D1%80%D0%B0%D1%82%D0%B5%D0%BB%D1%8F.docx?v=fe71a9128f63a8cf",
    "content": "generated/manuscripts/22b2486afd1821a34c76440d24313dcdb90a5acb09eb1151529fadbbeaea0b5f.js"
  },
  {
    "id": "Друиды, не знающие Тильеру",
    "title": "Друиды, не знающие Тильеру",
    "type": "immit",
    "path": "documents/immit/%D0%94%D1%80%D1%83%D0%B8%D0%B4%D1%8B%2C%20%D0%BD%D0%B5%20%D0%B7%D0%BD%D0%B0%D1%8E%D1%89%D0%B8%D0%B5%20%D0%A2%D0%B8%D0%BB%D1%8C%D0%B5%D1%80%D1%83.docx?v=6917bc52dd3e9ff5",
    "content": "generated/manuscripts/6662b4167af91d62f7b8f21b6d488de2010e51456929685e66106a3178fc7c31.js"
  },
  {
    "id": "Легенда великой степи2",
    "title": "Легенда великой степи",
    "type": "immit",
    "path": "documents/immit/%D0%9B%D0%B5%D0%B3%D0%B5%D0%BD%D0%B4%D0%B0%20%D0%B2%D0%B5%D0%BB%D0%B8%D0%BA%D0%BE%D0%B9%20%D1%81%D1%82%D0%B5%D0%BF%D0%B82.docx?v=103202d0ddc790cd",
    "content": "generated/manuscripts/3d5e34e33ad695f5c500b35aaae62c085daeb4636fce5cfc2d1c0a8eedd0db79.js"
  },
  {
    "id": "О возможности распределения единого сознания между несколькими организмами",
    "title": "О возможности распределения единого сознания между несколькими организмами",
    "type": "immit",
    "path": "documents/immit/%D0%9E%20%D0%B2%D0%BE%D0%B7%D0%BC%D0%BE%D0%B6%D0%BD%D0%BE%D1%81%D1%82%D0%B8%20%D1%80%D0%B0%D1%81%D0%BF%D1%80%D0%B5%D0%B4%D0%B5%D0%BB%D0%B5%D0%BD%D0%B8%D1%8F%20%D0%B5%D0%B4%D0%B8%D0%BD%D0%BE%D0%B3%D0%BE%20%D1%81%D0%BE%D0%B7%D0%BD%D0%B0%D0%BD%D0%B8%D1%8F%20%D0%BC%D0%B5%D0%B6%D0%B4%D1%83%20%D0%BD%D0%B5%D1%81%D0%BA%D0%BE%D0%BB%D1%8C%D0%BA%D0%B8%D0%BC%D0%B8%20%D0%BE%D1%80%D0%B3%D0%B0%D0%BD%D0%B8%D0%B7%D0%BC%D0%B0%D0%BC%D0%B8.docx?v=fddb8f4d0cc5ea6a",
    "content": "generated/manuscripts/45296d5c434ab082806f2162d27a76d50f9d96020e900f8c319d87d8c4c1c7cc.js"
  },
  {
    "id": "О грибах, растущих на живом",
    "title": "О грибах, растущих на живом",
    "type": "immit",
    "path": "documents/immit/%D0%9E%20%D0%B3%D1%80%D0%B8%D0%B1%D0%B0%D1%85%2C%20%D1%80%D0%B0%D1%81%D1%82%D1%83%D1%89%D0%B8%D1%85%20%D0%BD%D0%B0%20%D0%B6%D0%B8%D0%B2%D0%BE%D0%BC.docx?v=6efd56c9350dd80f",
    "content": "generated/manuscripts/20cd50249733da560cd1891d345a9e81d8d23cb35d3d486008e4182d9c38a488.js"
  },
  {
    "id": "О приготовлении зелья беспрепятственного шага",
    "title": "О приготовлении зелья беспрепятственного шага",
    "type": "immit",
    "path": "documents/immit/%D0%9E%20%D0%BF%D1%80%D0%B8%D0%B3%D0%BE%D1%82%D0%BE%D0%B2%D0%BB%D0%B5%D0%BD%D0%B8%D0%B8%20%D0%B7%D0%B5%D0%BB%D1%8C%D1%8F%20%D0%B1%D0%B5%D1%81%D0%BF%D1%80%D0%B5%D0%BF%D1%8F%D1%82%D1%81%D1%82%D0%B2%D0%B5%D0%BD%D0%BD%D0%BE%D0%B3%D0%BE%20%D1%88%D0%B0%D0%B3%D0%B0.docx?v=2afab590f4e51db3",
    "content": "generated/manuscripts/f078b804ddaad6d37ddaf4f046948c276ede9d0dd37ff06bbcbb852af2bceddd.js"
  },
  {
    "id": "forgotten",
    "title": "О вере и угасании",
    "type": "aarazim",
    "path": "documents/aarazim/forgotten.docx?v=6822e2d29ee7c16b",
    "content": "generated/manuscripts/8061f3adc73e27fade75822d5f63ba88fbd628fccfdcae1d47326c9c298b2e27.js"
  },
  {
    "id": "Города под чёрным камнем",
    "title": "Города под чёрным камнем",
    "type": "aarazim",
    "path": "documents/aarazim/%D0%93%D0%BE%D1%80%D0%BE%D0%B4%D0%B0%20%D0%BF%D0%BE%D0%B4%20%D1%87%D1%91%D1%80%D0%BD%D1%8B%D0%BC%20%D0%BA%D0%B0%D0%BC%D0%BD%D0%B5%D0%BC.docx?v=1ae428224b2de58f",
    "content": "generated/manuscripts/d3d7e757aa6d0cb4fd0a20e1665712d14b401207ea4ac7da33323a741b9cfe39.js"
  },
  {
    "id": "Легенда великой степи3",
    "title": "Легенда великой степи",
    "type": "aarazim",
    "path": "documents/aarazim/%D0%9B%D0%B5%D0%B3%D0%B5%D0%BD%D0%B4%D0%B0%20%D0%B2%D0%B5%D0%BB%D0%B8%D0%BA%D0%BE%D0%B9%20%D1%81%D1%82%D0%B5%D0%BF%D0%B83.docx?v=00abb525aad2dba7",
    "content": "generated/manuscripts/a3bb0c8cd992d9fe353c0c68e3f0c51a85b4a0db47a20cf1b22e7b4db2cceda0.js"
  },
  {
    "id": "Наставление храмовому казначею",
    "title": "Наставление храмовому казначею",
    "type": "aarazim",
    "path": "documents/aarazim/%D0%9D%D0%B0%D1%81%D1%82%D0%B0%D0%B2%D0%BB%D0%B5%D0%BD%D0%B8%D0%B5%20%D1%85%D1%80%D0%B0%D0%BC%D0%BE%D0%B2%D0%BE%D0%BC%D1%83%20%D0%BA%D0%B0%D0%B7%D0%BD%D0%B0%D1%87%D0%B5%D1%8E.docx?v=a6a543451c1eaabd",
    "content": "generated/manuscripts/38668512e6788a026b5e272a9fd7ef9aa7c9136e858b9d588b138b04b50b6f43.js"
  },
  {
    "id": "О тех, кого не забрала смерть",
    "title": "О тех, кого не забрала смерть",
    "type": "aarazim",
    "path": "documents/aarazim/%D0%9E%20%D1%82%D0%B5%D1%85%2C%20%D0%BA%D0%BE%D0%B3%D0%BE%20%D0%BD%D0%B5%20%D0%B7%D0%B0%D0%B1%D1%80%D0%B0%D0%BB%D0%B0%20%D1%81%D0%BC%D0%B5%D1%80%D1%82%D1%8C.docx?v=22bb834487e87e77",
    "content": "generated/manuscripts/aff98432af6f794e3abcc60bbf132c0f5cd543c2782b3c75e4ad930373230372.js"
  },
  {
    "id": "Последнее ремесло",
    "title": "Последнее ремесло",
    "type": "aarazim",
    "path": "documents/aarazim/%D0%9F%D0%BE%D1%81%D0%BB%D0%B5%D0%B4%D0%BD%D0%B5%D0%B5%20%D1%80%D0%B5%D0%BC%D0%B5%D1%81%D0%BB%D0%BE.docx?v=5b7fbf0669f8769f",
    "content": "generated/manuscripts/9916272d948c565dece9c6d8eb12bd3841c3d48a070e6de4e849847dffb9532d.js"
  },
  {
    "id": "Храм без стен",
    "title": "Храм без стен",
    "type": "aarazim",
    "path": "documents/aarazim/%D0%A5%D1%80%D0%B0%D0%BC%20%D0%B1%D0%B5%D0%B7%20%D1%81%D1%82%D0%B5%D0%BD.docx?v=500d12f421965078",
    "content": "generated/manuscripts/f662489c75c75fbe7236d81f8b8e81b51208d11b3f3e59da5f9bccc2485ec73d.js"
  }
];

// Game Book Hub: прогрес и резултати в профила на читателя.
// Когато книгата е отворена от хъба (gamebookhub.com) с вход, прогресът ѝ
// (ключовете blues-duende:* в localStorage) се пази и в облака и се връща на всяко устройство,
// а финалите и докъде си стигнал се виждат в хъба → Профил → Прогрес.
// Без вход или при директно отваряне всичко работи както досега – само в браузъра.
// Този boot файл трябва да е ПЪРВИ в quasar.config.js, преди книгата да прочете прогреса си.
import { gbh } from '../gbh.js'
import { connectHub } from '../hub.js'

const GBH_API = 'https://cnuswftyjhnbghkxkqup.supabase.co/functions/v1/gbh-api'

export default async ({ router, store }) => {
  try {
    await gbh.init({ book: 'blues-duende', apiUrl: GBH_API })
    // настройките (език, тема, звук) остават на устройството
    await gbh.syncStorage({ prefix: ['blues-duende:'], exclude: ['blues-duende:meta:v2'] })
  } catch (e) {
    // мрежа/хъб недостъпни – книгата продължава локално
    console.warn('[gbh]', e)
  }

  // прогрес и резултати към профила в хъба – след като книгата е тръгнала
  router?.isReady().then(() => {
    try {
      connectHub({ store, gbh })
    } catch (e) {
      console.warn('[gbh]', e)
    }
  })
}

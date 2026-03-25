import { FC } from 'react'

import CookieAlert from '@/components/CookieAlert/CookieAlert'
import Footer from '@/components/Footer/Footer'
import Navbar from '@/components/Navbar/Navbar'
import Popup from '@/components/Popup/Popup'
import Scripts from '@/components/Scripts/Scripts'
import Widget from '@/components/Widget/Widget'

import { latoFont } from '@/assets/font'
import '@/assets/global.scss'

const RootLayout: FC<Children> = ({ children }) => (
  <html lang='pt-br'>
    <body className={latoFont.variable}>
      <Navbar />
      {children}
      <Footer />
      <Scripts />
      <Widget />
      <Popup />
      <CookieAlert />
    </body>
  </html>
)

export default RootLayout

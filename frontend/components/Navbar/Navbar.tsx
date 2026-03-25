import { FC } from 'react'

import { query } from '@/graphql/client'
import { NAVBAR_QUERY } from '@/graphql/queries/components'

import NavbarLinks from '@/components/NavbarLinks/NavbarLinks'

const getData = async () => {
  const res = await query(NAVBAR_QUERY)
  return res.navbar?.data?.attributes
}

const Navbar: FC = async () => {
  const data = await getData()

  return (
    <NavbarLinks
      logo={data?.logo.data?.attributes?.url}
      links={data?.links}
      dropdownLabel={data?.dropdownLabel}
      dropdownLinks={data?.dropdownLinks}
    />
  )
}

export default Navbar

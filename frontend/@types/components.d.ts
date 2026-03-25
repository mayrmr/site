interface Children {
  children: React.ReactElement | React.ReactElement[] | React.ReactNode
}

type SVGComponent = React.FC<React.SVGAttributes<SVGElement>>

type ApiLink = { url: string; label: string } | null

interface PageParams<Params extends Record<string, string | string[]>> {
  params: Params
}

interface PageSearchParams<Params extends Record<string, string>> {
  searchParams: Params
}

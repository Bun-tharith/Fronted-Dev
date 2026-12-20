export interface CategoryInf {
  slug: string
  name: string
  url: string
}

export default function CategoryProductComponent({ slug, name, url }: CategoryInf) {
  return (
    <section>
      <h1>Category Slug: {slug}</h1>
      <hr />
      <h2>Category Name: {name}</h2>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-wrap text-blue-500"
      >
        {url}
      </a>
    </section>
  )
}
import Header from './Header'

export default function Layout({ children }){
  return (
    <div className="app">
      <Header />
      <main className="main">
        <div className="content">{children}</div>
      </main>
    </div>
  )
}

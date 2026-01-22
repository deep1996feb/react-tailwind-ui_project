import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'

const App = () => {
  const users = [
    {
      'img': 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvZmVzc2lvbmFsJTIwd29tYW58ZW58MHx8MHx8fDA%3D',
      'intro': '',
      'color': 'crimson',
      'tag': 'Satisfied'
    },
    {
      'img': 'https://images.unsplash.com/photo-1696453423332-e2e75f5c8dfd?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      'intro': '',
      'color': 'lightseagreen',
      'tag': 'Pleasent'
    },
    {
      'img': 'https://images.unsplash.com/photo-1745434159123-5b99b94206ca?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      'intro': '',
      'color': '#C2185B',
      'tag': 'Content'
    },
    {
      'img': 'https://images.unsplash.com/photo-1600275669439-14e40452d20b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      'intro': '',
      'color': 'red',
      'tag': 'Approved'
    },
    {
      'img': 'https://images.unsplash.com/photo-1581065178026-390bc4e78dad?q=80&w=715&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      'intro': '',
      'color': '#1F2937',
      'tag': 'Approved'
    },
    {
      'img': 'https://images.unsplash.com/photo-1724128196193-520f74464b75?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      'intro': '',
      'color': 'brown',
      'tag': 'Approved'
    }
  ]
  return (
    <div>
      <Section1 users={users} />
      <Section2/>
    </div>
  )
}

export default App
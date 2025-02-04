import { useState } from 'react'
import './App.css'
import Header from './components/header'
import Display from './components/display'

function App() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const flashcards = [
    { description: 'Initializes a new Git repository.', command: 'git init' },
    { description: 'Clones a repository into a new directory.', command: 'git clone' },
    { description: 'Adds changes to the staging area.', command: 'git add' },
    { description: 'Records changes to the repository.', command: 'git commit' },
    { description: 'Displays the state of the working directory and staging area.', command: 'git status' },
    { description: 'Uploads local repository content to a remote repository.', command: 'git push' },
    { description: 'Fetches and integrates changes from a remote repository to the local repository.', command: 'git pull' },
    { description: 'Lists, creates, or deletes branches.', command: 'git branch' },
    { description: 'Joins two or more development histories together.', command: 'git merge' },
    { description: 'Manages set of tracked repositories.', command: 'git remote' },
  ];

  const nextRandomCard = () => setCurrentIndex(currentIndex => setNum(Math.floor(Math.random() * flashcards.size)));


  return (
    <div className="App">
      <Header />
      <Display 
        question="{{question}}" 
        answer="Initializes a new Git repository." 
      />
    </div>
  )
}

export default App

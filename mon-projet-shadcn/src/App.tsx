import { useState } from 'react'
import { Button } from './components/Button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './components/Card'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="App">
      <div className="container mx-auto p-4">
        <Card className="w-full max-w-md mx-auto">
          <CardHeader>
            <CardTitle>Mon Projet Shadcn</CardTitle>
            <CardDescription>
              Exemple de composants réutilisables avec Tailwind CSS
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p>Compteur: {count}</p>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button variant="outline" onClick={() => setCount(0)}>Réinitialiser</Button>
            <Button onClick={() => setCount(count + 1)}>Augmenter</Button>
          </CardFooter>
        </Card>
        
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Bouton Primaire</CardTitle>
            </CardHeader>
            <CardContent>
              <Button>Click me</Button>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Bouton Secondaire</CardTitle>
            </CardHeader>
            <CardContent>
              <Button variant="secondary">Click me</Button>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Bouton Destructif</CardTitle>
            </CardHeader>
            <CardContent>
              <Button variant="destructive">Click me</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default App
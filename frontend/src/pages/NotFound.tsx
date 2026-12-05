import { Link } from 'react-router'
import { Button } from '@/components/ui/button'

export function NotFound() {
  return (
    <div className="grid min-h-[60dvh] place-items-center px-4 text-center">
      <div>
        <p className="font-display text-6xl font-extrabold text-primary">
          404
        </p>
        <h1 className="mt-4 text-2xl font-bold">Nothing here</h1>
        <p className="mt-2 text-muted-foreground">This page does not exist, or it moved.</p>
        <Button asChild className="mt-6 rounded-full">
          <Link to="/">Back to the start</Link>
        </Button>
      </div>
    </div>
  )
}

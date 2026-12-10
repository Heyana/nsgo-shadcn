// Command nsgo-shadcn runs the NSGo Shadcn TSX component showcase.
package main

import (
	"embed"

	"github.com/nsgo-dev/nsgo"
	"github.com/nsgo-dev/nsgo-tsx/compiler"
)

//go:embed App.tsx nsgo.yaml lib/*.ts lib/*.tsx theme/*.ts ui/*.tsx ui/*.ts showcase/*.tsx
var src embed.FS

// Root is the showcase app mounted from App.tsx.
var Root = compiler.App(src, "App.tsx")

func main() {
	nsgo.Run(Root, nsgo.WindowSize(1200, 800))
}

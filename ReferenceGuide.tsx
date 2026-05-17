import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function ReferenceGuide() {
  return (
    <div className="space-y-6">
      <Tabs defaultValue="pronouns" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="pronouns">Pronombres</TabsTrigger>
          <TabsTrigger value="suffixes">Sufijos</TabsTrigger>
          <TabsTrigger value="verbs">Verbos</TabsTrigger>
          <TabsTrigger value="vocabulary">Vocabulario</TabsTrigger>
        </TabsList>

        {/* Pronouns Tab */}
        <TabsContent value="pronouns">
          <Card>
            <CardHeader>
              <CardTitle>Pronombres Personales</CardTitle>
              <CardDescription>
                Estructura fundamental del quechua: Sujeto + Verbo
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-2 px-3 font-semibold">Quechua</th>
                      <th className="text-left py-2 px-3 font-semibold">Español</th>
                      <th className="text-left py-2 px-3 font-semibold">Tipo</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-border hover:bg-muted/50">
                      <td className="py-2 px-3 font-mono text-primary">Noqa</td>
                      <td className="py-2 px-3">Yo</td>
                      <td className="py-2 px-3 text-muted-foreground">1ª singular</td>
                    </tr>
                    <tr className="border-b border-border hover:bg-muted/50">
                      <td className="py-2 px-3 font-mono text-primary">Qan</td>
                      <td className="py-2 px-3">Tú</td>
                      <td className="py-2 px-3 text-muted-foreground">2ª singular</td>
                    </tr>
                    <tr className="border-b border-border hover:bg-muted/50">
                      <td className="py-2 px-3 font-mono text-primary">Pay</td>
                      <td className="py-2 px-3">Él/Ella</td>
                      <td className="py-2 px-3 text-muted-foreground">3ª singular</td>
                    </tr>
                    <tr className="border-b border-border hover:bg-muted/50">
                      <td className="py-2 px-3 font-mono text-primary">Noqanchis</td>
                      <td className="py-2 px-3">Nosotros (incluyente)</td>
                      <td className="py-2 px-3 text-muted-foreground">1ª plural incl.</td>
                    </tr>
                    <tr className="border-b border-border hover:bg-muted/50">
                      <td className="py-2 px-3 font-mono text-primary">Noqayku</td>
                      <td className="py-2 px-3">Nosotros (excluyente)</td>
                      <td className="py-2 px-3 text-muted-foreground">1ª plural excl.</td>
                    </tr>
                    <tr className="border-b border-border hover:bg-muted/50">
                      <td className="py-2 px-3 font-mono text-primary">Qankuna</td>
                      <td className="py-2 px-3">Ustedes</td>
                      <td className="py-2 px-3 text-muted-foreground">2ª plural</td>
                    </tr>
                    <tr className="hover:bg-muted/50">
                      <td className="py-2 px-3 font-mono text-primary">Paykuna</td>
                      <td className="py-2 px-3">Ellos/Ellas</td>
                      <td className="py-2 px-3 text-muted-foreground">3ª plural</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Suffixes Tab */}
        <TabsContent value="suffixes">
          <div className="space-y-4">
            {/* Verbal Suffixes */}
            <Card>
              <CardHeader>
                <CardTitle>Sufijos Verbales - Presente Simple</CardTitle>
                <CardDescription>Terminaciones para conjugar verbos en presente</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-2 px-3 font-semibold">Pronombre</th>
                        <th className="text-left py-2 px-3 font-semibold">Sufijo</th>
                        <th className="text-left py-2 px-3 font-semibold">Ejemplo: mikhuy (comer)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-border hover:bg-muted/50">
                        <td className="py-2 px-3">Noqa</td>
                        <td className="py-2 px-3 font-mono text-primary">-ni</td>
                        <td className="py-2 px-3 font-mono">mikhuni</td>
                      </tr>
                      <tr className="border-b border-border hover:bg-muted/50">
                        <td className="py-2 px-3">Qan</td>
                        <td className="py-2 px-3 font-mono text-primary">-nki</td>
                        <td className="py-2 px-3 font-mono">mikhunki</td>
                      </tr>
                      <tr className="border-b border-border hover:bg-muted/50">
                        <td className="py-2 px-3">Pay</td>
                        <td className="py-2 px-3 font-mono text-primary">-n</td>
                        <td className="py-2 px-3 font-mono">mikhun</td>
                      </tr>
                      <tr className="border-b border-border hover:bg-muted/50">
                        <td className="py-2 px-3">Noqanchis</td>
                        <td className="py-2 px-3 font-mono text-primary">-nchis</td>
                        <td className="py-2 px-3 font-mono">mikhunchis</td>
                      </tr>
                      <tr className="border-b border-border hover:bg-muted/50">
                        <td className="py-2 px-3">Noqayku</td>
                        <td className="py-2 px-3 font-mono text-primary">-yku</td>
                        <td className="py-2 px-3 font-mono">mikhuyku</td>
                      </tr>
                      <tr className="border-b border-border hover:bg-muted/50">
                        <td className="py-2 px-3">Qankuna</td>
                        <td className="py-2 px-3 font-mono text-primary">-nkichis</td>
                        <td className="py-2 px-3 font-mono">mikhunkichis</td>
                      </tr>
                      <tr className="hover:bg-muted/50">
                        <td className="py-2 px-3">Paykuna</td>
                        <td className="py-2 px-3 font-mono text-primary">-nku</td>
                        <td className="py-2 px-3 font-mono">mikhunku</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Possessive Suffixes */}
            <Card>
              <CardHeader>
                <CardTitle>Sufijos Posesivos</CardTitle>
                <CardDescription>Indican a quién pertenece algo (ejemplo: wasi = casa)</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-2 px-3 font-semibold">Pronombre</th>
                        <th className="text-left py-2 px-3 font-semibold">Sufijo</th>
                        <th className="text-left py-2 px-3 font-semibold">Ejemplo: wasi (casa)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-border hover:bg-muted/50">
                        <td className="py-2 px-3">Noqa</td>
                        <td className="py-2 px-3 font-mono text-primary">-y</td>
                        <td className="py-2 px-3 font-mono">wasiy (mi casa)</td>
                      </tr>
                      <tr className="border-b border-border hover:bg-muted/50">
                        <td className="py-2 px-3">Qan</td>
                        <td className="py-2 px-3 font-mono text-primary">-yki</td>
                        <td className="py-2 px-3 font-mono">wasiyki (tu casa)</td>
                      </tr>
                      <tr className="border-b border-border hover:bg-muted/50">
                        <td className="py-2 px-3">Pay</td>
                        <td className="py-2 px-3 font-mono text-primary">-n</td>
                        <td className="py-2 px-3 font-mono">wasin (su casa)</td>
                      </tr>
                      <tr className="border-b border-border hover:bg-muted/50">
                        <td className="py-2 px-3">Noqanchis</td>
                        <td className="py-2 px-3 font-mono text-primary">-nchis</td>
                        <td className="py-2 px-3 font-mono">wasinchis (nuestra casa)</td>
                      </tr>
                      <tr className="border-b border-border hover:bg-muted/50">
                        <td className="py-2 px-3">Noqayku</td>
                        <td className="py-2 px-3 font-mono text-primary">-yku</td>
                        <td className="py-2 px-3 font-mono">wasiyku (nuestra casa)</td>
                      </tr>
                      <tr className="border-b border-border hover:bg-muted/50">
                        <td className="py-2 px-3">Qankuna</td>
                        <td className="py-2 px-3 font-mono text-primary">-ykichis</td>
                        <td className="py-2 px-3 font-mono">wasiykichis (su casa)</td>
                      </tr>
                      <tr className="hover:bg-muted/50">
                        <td className="py-2 px-3">Paykuna</td>
                        <td className="py-2 px-3 font-mono text-primary">-nku</td>
                        <td className="py-2 px-3 font-mono">wasinku (su casa)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Object Marker */}
            <Card>
              <CardHeader>
                <CardTitle>Sufijo de Objeto Directo</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 mb-4">
                  <p className="font-mono text-primary font-semibold mb-2">-ta</p>
                  <p className="text-sm">Se añade al sustantivo para marcar que es el objeto directo de la acción.</p>
                  <p className="text-sm mt-2 text-muted-foreground">Ejemplo: papa + -ta = papata (papa como objeto directo)</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Verbs Tab */}
        <TabsContent value="verbs">
          <Card>
            <CardHeader>
              <CardTitle>Verbos Comunes</CardTitle>
              <CardDescription>Verbos utilizados en los ejercicios</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-2 px-3 font-semibold">Quechua</th>
                      <th className="text-left py-2 px-3 font-semibold">Español</th>
                      <th className="text-left py-2 px-3 font-semibold">Ejemplo</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-border hover:bg-muted/50">
                      <td className="py-2 px-3 font-mono text-primary">mikhuy</td>
                      <td className="py-2 px-3">Comer</td>
                      <td className="py-2 px-3 text-sm">Noqa mikhuni (Yo como)</td>
                    </tr>
                    <tr className="border-b border-border hover:bg-muted/50">
                      <td className="py-2 px-3 font-mono text-primary">upyay</td>
                      <td className="py-2 px-3">Beber</td>
                      <td className="py-2 px-3 text-sm">Qan upyanki (Tú bebes)</td>
                    </tr>
                    <tr className="border-b border-border hover:bg-muted/50">
                      <td className="py-2 px-3 font-mono text-primary">puriy</td>
                      <td className="py-2 px-3">Caminar</td>
                      <td className="py-2 px-3 text-sm">Pay purin (Él camina)</td>
                    </tr>
                    <tr className="hover:bg-muted/50">
                      <td className="py-2 px-3 font-mono text-primary">llank\'ay</td>
                      <td className="py-2 px-3">Trabajar</td>
                      <td className="py-2 px-3 text-sm">Noqanchis llank\'anchis (Nosotros trabajamos)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Vocabulary Tab */}
        <TabsContent value="vocabulary">
          <Card>
            <CardHeader>
              <CardTitle>Vocabulario Esencial</CardTitle>
              <CardDescription>Sustantivos y palabras clave utilizadas en los ejercicios</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-2 px-3 font-semibold">Quechua</th>
                      <th className="text-left py-2 px-3 font-semibold">Español</th>
                      <th className="text-left py-2 px-3 font-semibold">Categoría</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-border hover:bg-muted/50">
                      <td className="py-2 px-3 font-mono text-primary">papa</td>
                      <td className="py-2 px-3">Papa</td>
                      <td className="py-2 px-3 text-muted-foreground">Alimento</td>
                    </tr>
                    <tr className="border-b border-border hover:bg-muted/50">
                      <td className="py-2 px-3 font-mono text-primary">sara</td>
                      <td className="py-2 px-3">Maíz</td>
                      <td className="py-2 px-3 text-muted-foreground">Alimento</td>
                    </tr>
                    <tr className="border-b border-border hover:bg-muted/50">
                      <td className="py-2 px-3 font-mono text-primary">yaku</td>
                      <td className="py-2 px-3">Agua</td>
                      <td className="py-2 px-3 text-muted-foreground">Bebida</td>
                    </tr>
                    <tr className="border-b border-border hover:bg-muted/50">
                      <td className="py-2 px-3 font-mono text-primary">t\'anta</td>
                      <td className="py-2 px-3">Pan</td>
                      <td className="py-2 px-3 text-muted-foreground">Alimento</td>
                    </tr>
                    <tr className="hover:bg-muted/50">
                      <td className="py-2 px-3 font-mono text-primary">wasi</td>
                      <td className="py-2 px-3">Casa</td>
                      <td className="py-2 px-3 text-muted-foreground">Lugar</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

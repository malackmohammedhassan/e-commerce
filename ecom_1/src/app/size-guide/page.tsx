import { Container, Section, Heading2, BodyText, Heading4 } from '@/components/ui'

export default function SizeGuidePage() {
  return (
    <Section className="pt-32">
      <Container>
        <div className="max-w-3xl">
          <Heading2 className="mb-8">Size Guide</Heading2>

          <div className="mb-12">
            <Heading4 className="mb-4">Footwear Size Chart</Heading4>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 pr-4">US</th>
                    <th className="text-left py-3 pr-4">EU</th>
                    <th className="text-left py-3 pr-4">UK</th>
                    <th className="text-left py-3">CM</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border"><td className="py-3 pr-4">7</td><td className="py-3 pr-4">40</td><td className="py-3 pr-4">6</td><td className="py-3">25</td></tr>
                  <tr className="border-b border-border"><td className="py-3 pr-4">8</td><td className="py-3 pr-4">41</td><td className="py-3 pr-4">7</td><td className="py-3">26</td></tr>
                  <tr className="border-b border-border"><td className="py-3 pr-4">9</td><td className="py-3 pr-4">42</td><td className="py-3 pr-4">8</td><td className="py-3">27</td></tr>
                  <tr className="border-b border-border"><td className="py-3 pr-4">10</td><td className="py-3 pr-4">43</td><td className="py-3 pr-4">9</td><td className="py-3">28</td></tr>
                  <tr className="border-b border-border"><td className="py-3 pr-4">11</td><td className="py-3 pr-4">44</td><td className="py-3 pr-4">10</td><td className="py-3">29</td></tr>
                  <tr><td className="py-3 pr-4">12</td><td className="py-3 pr-4">45</td><td className="py-3 pr-4">11</td><td className="py-3">30</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <Heading4 className="mb-4">How to Measure</Heading4>
            <BodyText className="mb-4">Stand on a piece of paper and mark your heel and toe. Measure the distance between the two points and match to the size chart above.</BodyText>
          </div>
        </div>
      </Container>
    </Section>
  )
}
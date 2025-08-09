import { Button } from "./components/ui/Button";
import { Card } from "./components/ui/Card";
import { Heading } from "./components/ui/Heading";
import { Image } from "./components/ui/Image";
import { Navigation } from "./components/ui/Navigation";
import { Paragraph } from "./components/ui/Paragraph";
import { data } from "./data";
import { useGetIndex } from "./hooks";

const SURPRISE_ME = "surprise me";

export const App = () => {
  const personCount = data.length;
  const { index, setIndex, getSurpriseIndex } = useGetIndex(0, personCount)
  const { name, job, image, text } = data[index];

  return (
    <main className="w-full h-svh flex items-center justify-center bg-gray-50 text-gray-900">
      <Card>
        <Image src={image} alt={name} />
        <Heading title={name} subtitle={job} />
        <Paragraph text={text} />
        <Navigation index={index} setIndex={setIndex} personCount={personCount} />
        <Button title={SURPRISE_ME} onClick={getSurpriseIndex} />
      </Card>
    </main>
  );
};

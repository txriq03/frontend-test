"use client";
import Container from "./ui/Container";
import { Image } from "@heroui/image";
import CustomButton from "./ui/CustomButton";
import useIsMobile from "@/hooks/useIsMobile";
import { socialLinks } from "@/lib/data";
import { useDisclosure } from "@heroui/modal";
import MapModal from "./MapModal";

type Variant = "socials" | "map";

interface OurStoryProps {
  variant?: Variant;
  className?: string;
}

const OurStory = ({ variant = "socials", className }: OurStoryProps) => {
  const isMobile = useIsMobile();

  const { isOpen, onOpen, onOpenChange } = useDisclosure(); // Used to control the Map Modal
  return (
    <section className={className}>
      <Container className="flex flex-col sm:flex-row w-full gap-3">
        {/* Text */}
        <div className="flex-1/2 w-full space-y-5">
          <h2 className=" text-[1.5rem] sm:text-[1.5rem] md:text-[2rem] lg:text-[3rem] xl:text-[4rem] font-bold pt-10">
            OUR STORY
          </h2>
          <p className="text-[0.8rem] sm:text-sm lg:text-base">
            Phasellus ultrices, masso vel commodo maximus, ex metus occumsan
            ante, id maximus turpis augue id lacus. Nullam porttitor mauris nec
            fermentum fermentum. Pellentesque habitant morbi.
          </p>
          {variant === "socials" ? (
            <div className="flex flex-col gap-2 items-start">
              <div className="inline-flex lg:flex-col gap-2 flex-wrap">
                {socialLinks.slice(0, 3).map((social) => (
                  <CustomButton key={social.name} size={isMobile ? "sm" : "md"}>
                    {social.name}
                  </CustomButton>
                ))}
              </div>
            </div>
          ) : (
            <>
              <CustomButton size={isMobile ? "sm" : "md"} onPress={onOpen}>
                View Map
              </CustomButton>

              {/* Map Modal  */}
              <MapModal isOpen={isOpen} onOpenChange={onOpenChange} />
            </>
          )}
        </div>

        {/* Image */}
        <div className="flex-1/2">
          <Image
            alt="Sign post image"
            src={"/assets/img/asignpostimage.jpg"}
            radius="none"
            className="w-full"
          />
        </div>
      </Container>
    </section>
  );
};

export default OurStory;

import Image from "next/image";
import { Icon } from "@/components/ui/icon";
import type { BookingProgramOption } from "./booking-types";
import avatar from "../../../../public/images/articles/author-liana.webp";

/** "Booking summary" (Figma 2763:4000): who, program, duration, platform, price, text. */
export function BookingSummary({ program }: { program: BookingProgramOption }) {
  return (
    <div className="flex flex-col gap-s">
      <div className="flex items-center gap-xs">
        <Image src={avatar} alt="" width={48} height={48} className="size-12 rounded-pill" />
        <p className="type-caption text-text-secondary">Liana Bury</p>
      </div>
      <h3 className="type-h4 text-text-primary">{program.name}</h3>
      <ul className="flex flex-col gap-2xs">
        <li className="flex items-center gap-2xs type-body-s text-text-primary">
          <Icon name="clock" className="text-text-muted" />
          <span>{program.duration}</span>
        </li>
        <li className="flex items-center gap-2xs type-body-s text-text-primary">
          <Icon name="laptop" className="text-text-muted" />
          <span>Zoom lub Google Meet</span>
        </li>
      </ul>
      <p className="flex flex-wrap items-end gap-x-2xs">
        <span className="type-h4 text-text-primary">{program.price}</span>
        <span className="type-caption text-text-secondary">{program.priceNote}</span>
      </p>
      <p className="type-body-s text-text-primary">{program.description}</p>
    </div>
  );
}

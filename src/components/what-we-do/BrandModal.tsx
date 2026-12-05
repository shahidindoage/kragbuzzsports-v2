import { useId } from "react";
import type { WhatWeDoItem } from "../../data/whatWeDo";
import Modal from "../ui/Modal";
import BrandSocials from "./BrandSocials";
import "./BrandModal.css";

type BrandModalProps = {
  item: WhatWeDoItem;
  onClose: () => void;
};

/** Pop-up with the full description and the social profiles of one brand. */
export default function BrandModal({ item, onClose }: BrandModalProps) {
  const titleId = useId();

  return (
    <Modal labelledBy={titleId} onClose={onClose}>
      <div className="brand-modal__header">
        <img className="brand-modal__logo" src={item.logo} alt="" />
        <h2 id={titleId} className="brand-modal__title">
          {item.title}
        </h2>
      </div>

      <p className="brand-modal__text">{item.description}</p>

      <BrandSocials socials={item.socials} label={item.title} className="brand-modal__socials" />
    </Modal>
  );
}

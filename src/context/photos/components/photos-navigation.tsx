import ButtonIcon from "../../../components/button-icon";
import Skeleton from "../../../components/skeleton";
import ArrowLeftIcon from "../../../assets/icons/left.svg?react";
import ArrowRightIcon from "../../../assets/icons/right.svg?react";
import Button from "../../../components/button";
import { useNavigate } from "react-router";
import { cx } from "tailwind-variants";

interface PhotosNavigationProps extends React.ComponentProps<"div"> {
  previousPhotoId?: string;
  nextPhotoId?: string;
  loading?: boolean;
}

export default function PhotoNavigator({
  previousPhotoId,
  nextPhotoId,
  className,
  loading,
  ...props
}: PhotosNavigationProps) {
  const navigate = useNavigate();
  return (
    <div {...props} className={cx("flex gap-2 ", className)}>
      {!loading ? (
        <>
          <ButtonIcon
            icon={ArrowLeftIcon}
            variant="secondary"
            disabled={!previousPhotoId}
            onClick={() => navigate(`/image/${previousPhotoId}`)}
          />
          <Button
            variant="secondary"
            icon={ArrowRightIcon}
            disabled={!nextPhotoId}
            onClick={() => navigate(`/image/${nextPhotoId}`)}
          >
            Proxima imagem
          </Button>
        </>
      ) : (
        <>
          <Skeleton className="w-10 h-10" />
          <Skeleton className="w-10 h-10" />
        </>
      )}
    </div>
  );
}

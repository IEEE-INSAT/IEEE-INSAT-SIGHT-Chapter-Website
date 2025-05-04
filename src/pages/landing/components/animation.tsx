import { cld } from '@/utils/cloudinary';
import { fit } from '@cloudinary/url-gen/actions/resize';

export const Animation = () => (
  <svg
    id="egMt1kNFZKS1"
    xmlns="http://www.w3.org/2000/svg"
    xmlnsXlink="http://www.w3.org/1999/xlink"
    viewBox="0 0 500 500"
    shapeRendering="geometricPrecision"
    textRendering="geometricPrecision"
    className={'object-contain h-full w-full'}
  >
    <style
      dangerouslySetInnerHTML={{
        __html:
          '\n#egMt1kNFZKS2_tr {animation: egMt1kNFZKS2_tr__tr 10000ms linear infinite normal forwards}@keyframes egMt1kNFZKS2_tr__tr { 0% {transform: translate(250px,250px) rotate(0deg)} 100% {transform: translate(250px,250px) rotate(360deg)}}\n',
      }}
    />
    <g id="egMt1kNFZKS2_tr" transform="translate(250,250) rotate(0)">
      <image
        width="394.69"
        height="394.69"
        href={cld
          .image('kte9iotwg6yzyhkgut97')
          .format('webp')
          .resize(fit().width(600).height(600))
          .toURL()}
        preserveAspectRatio="xMidYMid meet"
        transform="translate(-197.345,-197.345)"
      />
    </g>
    <image
      className={'brightness-0 dark:brightness-100'}
      width="589.12"
      height="589.12"
      href={cld
        .image('nlubpydz1xtsb6sezd0r')
        .format('webp')
        .resize(fit().width(600).height(600))
        .toURL()}
      preserveAspectRatio="xMidYMid meet"
      transform="translate(-44.56-44.56)"
    />
  </svg>
);

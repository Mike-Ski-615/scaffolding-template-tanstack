export default function MobileAppDownloadContent() {
  return (
    <div className="flex flex-col items-center justify-center">
      <img
        src="/QR%20code.png"
        alt="扫码下载应用二维码"
        width={400}
        height={400}
        className="size-10 m-2"
      />
      <span className="text-center text-xs leading-4 font-medium">
        扫码下载应用
      </span>
    </div>
  );
}

export default function MobileAppDownloadContent() {
  return (
    <>
      <div className="overflow-hidden rounded-md bg-white p-1.5 dark:bg-black">
        <img
          src="/QR%20code.png"
          alt="扫码下载应用二维码"
          width={400}
          height={400}
          className="size-10"
        />
      </div>
      <span className="text-center text-xs leading-4 font-medium">
        扫码下载应用
      </span>
    </>
  );
}

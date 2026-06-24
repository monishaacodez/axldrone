import Link from "next/link";
import "./_content-detail-download.scss";

function PdfIcon() {
  return (
    <svg
      className="content-detail-download__pdf-icon"
      xmlns="http://www.w3.org/2000/svg"
      width="22"
      height="29"
      viewBox="0 0 22 29"
      fill="none"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M3.77535 0H13.471L21.6884 8.56523V25.2247C21.6884 27.3116 20 29 17.9203 29H3.77535C1.6884 29 5.96379e-10 27.3116 5.96379e-10 25.2247V3.77535C-3.66408e-05 1.6884 1.68836 0 3.77535 0Z"
        fill="#E5252A"
      />
      <path
        opacity="0.302"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M13.4639 0V8.5H21.6885L13.4639 0Z"
        fill="white"
      />
      <path
        d="M4.1958 21.6374V16.3403H6.44943C7.00741 16.3403 7.44945 16.4925 7.78278 16.8041C8.1161 17.1084 8.28278 17.5215 8.28278 18.036C8.28278 18.5505 8.1161 18.9635 7.78278 19.2679C7.44945 19.5795 7.00741 19.7316 6.44943 19.7316H5.55087V21.6374H4.1958ZM5.55087 18.5795H6.29726C6.50014 18.5795 6.65957 18.536 6.76828 18.4346C6.87696 18.3404 6.93497 18.2099 6.93497 18.036C6.93497 17.8621 6.877 17.7317 6.76828 17.6375C6.65961 17.536 6.50018 17.4926 6.29726 17.4926H5.55087V18.5795ZM8.84072 21.6374V16.3403H10.7175C11.0871 16.3403 11.4349 16.391 11.761 16.4998C12.0871 16.6084 12.3842 16.7606 12.6451 16.9708C12.9059 17.1737 13.1161 17.449 13.2683 17.7969C13.4132 18.1447 13.4929 18.5433 13.4929 18.9925C13.4929 19.4346 13.4132 19.8331 13.2683 20.1809C13.1161 20.5287 12.9059 20.8041 12.6451 21.007C12.3842 21.2171 12.0871 21.3693 11.761 21.478C11.4349 21.5867 11.0871 21.6374 10.7175 21.6374H8.84072ZM10.1668 20.4853H10.5581C10.7682 20.4853 10.9639 20.4636 11.1451 20.4128C11.319 20.3621 11.4856 20.2824 11.6451 20.1737C11.7972 20.065 11.9204 19.9128 12.0074 19.7099C12.0943 19.507 12.1378 19.2679 12.1378 18.9925C12.1378 18.7099 12.0943 18.4708 12.0074 18.2679C11.9204 18.065 11.7972 17.9128 11.6451 17.8041C11.4856 17.6954 11.319 17.6157 11.1451 17.565C10.9639 17.5143 10.7682 17.4925 10.5581 17.4925H10.1668V20.4853ZM14.1741 21.6374V16.3403H17.9422V17.4925H15.5291V18.3403H17.4567V19.4853H15.5291V21.6374H14.1741Z"
        fill="white"
      />
    </svg>
  );
}

function DownloadArrowIcon() {
  return (
    <svg
      className="content-detail-download__arrow"
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4.375 16.25H15.625C15.9702 16.25 16.25 16.5298 16.25 16.875C16.25 17.1818 16.0289 17.437 15.7373 17.4899L15.625 17.5H4.375C4.02982 17.5 3.75 17.2202 3.75 16.875C3.75 16.5682 3.97109 16.313 4.26266 16.2601L4.375 16.25ZM9.88766 1.26007L10 1.25C10.3068 1.25 10.562 1.47109 10.6149 1.76266L10.625 1.875V12.865L13.9775 9.51364C14.1944 9.29668 14.5312 9.27258 14.7748 9.44132L14.8614 9.51364C15.0783 9.7306 15.1024 10.0674 14.9337 10.311L14.8614 10.3975L10.4419 14.8169C10.225 15.0339 9.8882 15.058 9.64462 14.8893L9.55806 14.8169L5.13864 10.3975C4.89456 10.1534 4.89456 9.75772 5.13864 9.51364C5.3556 9.29668 5.69238 9.27258 5.93596 9.44132L6.02252 9.51364L9.375 12.865V1.875C9.375 1.56818 9.59609 1.31299 9.88766 1.26007Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function ContentDetailDownload({ data }) {
  const title = data?.title ?? "Download Casestudy:";
  const file = data?.file;
  const downloadLabel = data?.downloadLabel ?? "Download";

  if (!file?.href) return null;

  const fileLabel = file.label ?? "PDF";
  const fileSize = file.size ?? "";
  const meta = [fileLabel, fileSize].filter(Boolean).join(" ");

  const downloadProps =
    file.download === true
      ? { download: "" }
      : file.download
        ? { download: file.download }
        : {};

  return (
    <div className="content-detail-download">
      <div className="content-detail-download__title">{title}</div>
      <div className="content-detail-download__body">
        <div className="content-detail-download__file">
          <PdfIcon />
          <span className="content-detail-download__meta">{meta}</span>
        </div>
        <Link
          href={file.href}
          className="content-detail-download__action"
          {...downloadProps}
        >
          {downloadLabel}
          <DownloadArrowIcon />
        </Link>
      </div>
    </div>
  );
}

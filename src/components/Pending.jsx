export default function Pending() {
  return (
    <>
      <span className="waiter"></span>
      <style jsx>{`
        .waiter {
          width: 17px;
          height: 17px;
          border: 2px solid #9CA3AF;
          border-bottom-color: #262C36;
          border-radius: 50%;
          display: inline-block;
          box-sizing: border-box;
          animation: rotation 1s linear infinite;
        }

        @keyframes rotation {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </>
  );
}

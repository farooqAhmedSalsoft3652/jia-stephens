import PropTypes from 'prop-types';
import { Modal, Button } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTimes } from '@fortawesome/free-solid-svg-icons';
import Lottie from 'react-lottie';
import checkMark from './checkMark.json';
import questionMark from './questionMark.json';

const CustomModal = ({
  show,
  onHide,
  backdrop,
  keyboard,
  centered,
  success,
  title,
  text,
  children,
  btnTextSuccess,
  onSuccessAction,
  onConfirm,
}) => {
  const handleClose = () => {
    onHide && onHide();
  };

  const handleSuccessAction = () => {
    onSuccessAction ? onSuccessAction() : handleClose();
  };

  return (
    <Modal
      size="md"
      aria-labelledby="contained-modal-title-vcenter"
      show={show}
      onHide={handleClose}
      backdrop={backdrop}
      keyboard={keyboard}
      centered={centered}
    >
      <Modal.Header closeButton>
        <Modal.Title id="contained-modal-title-vcenter" />
        <button type="button" className="btn close" onClick={handleClose}>
          <FontAwesomeIcon icon={faTimes} />
        </button>
      </Modal.Header>
      <Modal.Body className="px-5">
        <Lottie
          className={`mx-auto lottie-animation ${success ? '' : 'question-icon'}`}
          animationData={success ? checkMark : questionMark}
          loop={true}
        />
        <h3 className="modal-title text-center mb-2 fw-medium position-relative">{title}</h3>
        <h6 className="modal-title text-center mb-0 position-relative">{text}</h6>
        {children}
      </Modal.Body>
      <Modal.Footer className="border-0 pt-4 pb-4 text-center d-flex justify-content-center flex-column flex-sm-row align-items-stretch">
        {success ? (
          <Button variant="primary" onClick={handleSuccessAction}>
            {btnTextSuccess}
          </Button>
        ) : (
          <>
            <Button variant="secondary" onClick={handleClose}>
              No
            </Button>
            <Button variant="outline-primary" onClick={onConfirm}>
              Yes
            </Button>
          </>
        )}
      </Modal.Footer>
    </Modal>
  );
};

// CustomModal.propTypes = {
//   show: PropTypes.bool.isRequired,
//   onHide: PropTypes.func.isRequired,
//   backdrop: PropTypes.oneOfType([PropTypes.bool, PropTypes.string]),
//   keyboard: PropTypes.bool,
//   centered: PropTypes.bool,
//   success: PropTypes.bool,
//   title: PropTypes.string.isRequired,
//   text: PropTypes.string.isRequired,
//   children: PropTypes.node,
//   btnTextSuccess: PropTypes.string,
//   onSuccessAction: PropTypes.func,
//   onConfirm: PropTypes.func,
// };

// CustomModal.defaultProps = {
//   backdrop: 'static',
//   keyboard: false,
//   centered: true,
//   success: false,
//   btnTextSuccess: 'Ok',
// };

export default CustomModal;

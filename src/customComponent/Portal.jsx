/**
 * @file Portal.jsx
 * @description React portal component for rendering children into document body
 * @module CustomComponent
 * @author Aditya Tripathi
 * @copyright 2024-2026 GENEXA CARETECH INNOVATIONS
 * @version 1.0.0
 */

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const Portal = ({ children }) => {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
        return () => setIsMounted(false);
    }, []);

    if (!isMounted) return null;

    return createPortal(children, document.body);
}

export default Portal;
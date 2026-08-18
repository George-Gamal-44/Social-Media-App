import React from 'react';
import style from "./NotFounf.module.css";
import { Link } from "react-router-dom";

export default function NotFound() {

    return (
        <div className={style.notFound}>

            <div className={style.container}>

                {/* 404 */}
                <h1 className={style.errorCode}>
                    404
                </h1>

                {/* Icon */}
                <div className={style.icon}>
                    🔍
                </div>

                {/* Title */}
                <h2 className={style.title}>
                    Page Not Found
                </h2>

                {/* Description */}
                <p className={style.description}>
                    Oops! The page you're looking for doesn't exist
                    or may have been moved.
                </p>

                {/* Button */}
                <Link
                    to="/"
                    className={style.homeButton}
                >
                    ← Back to Home
                </Link>

            </div>

        </div>
    );
}
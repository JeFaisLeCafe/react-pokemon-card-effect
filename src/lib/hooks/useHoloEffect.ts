import { useState, useEffect, useRef, useCallback } from 'react';
import { UseHoloEffectOptions, UseHoloEffectReturn } from '../types';

/**
 * Custom hook to handle the holographic effect interactions
 * @param options Configuration options for the holographic effect
 * @returns Object containing the ref, rotation values, and hover state
 */
export const useHoloEffect = (options?: UseHoloEffectOptions): UseHoloEffectReturn => {
  const {
    maxRotation = 10,
    enableGyroscope = false,
    gyroscopeSensitivity = 5,
  } = options || {};

  const ref = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  // Handle mouse movement
  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    
    // Calculate the center of the element
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Calculate the mouse position relative to the center
    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;
    
    // Calculate the rotation values based on mouse position
    // Normalize by the element dimensions and apply the max rotation
    const rotX = (mouseY / (rect.height / 2)) * maxRotation * -1;
    const rotY = (mouseX / (rect.width / 2)) * maxRotation;
    
    setRotateX(rotX);
    setRotateY(rotY);
  }, [maxRotation]);

  // Handle mouse enter/leave
  const handleMouseEnter = useCallback(() => {
    setIsHovering(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovering(false);
    setRotateX(0);
    setRotateY(0);
  }, []);

  // Handle gyroscope for mobile devices
  useEffect(() => {
    if (!enableGyroscope) return;

    const handleDeviceOrientation = (e: DeviceOrientationEvent) => {
      if (!e.beta || !e.gamma) return;
      
      // Beta is the front-to-back tilt in degrees, where front is positive
      // Gamma is the left-to-right tilt in degrees, where right is positive
      const beta = e.beta;
      const gamma = e.gamma;
      
      // Normalize and apply sensitivity
      const sensitivity = gyroscopeSensitivity / 10;
      const rotX = Math.max(Math.min(beta * sensitivity, maxRotation), -maxRotation);
      const rotY = Math.max(Math.min(gamma * sensitivity, maxRotation), -maxRotation);
      
      setRotateX(rotX);
      setRotateY(rotY);
    };

    window.addEventListener('deviceorientation', handleDeviceOrientation);
    
    return () => {
      window.removeEventListener('deviceorientation', handleDeviceOrientation);
    };
  }, [enableGyroscope, maxRotation, gyroscopeSensitivity]);

  // Add mouse event listeners
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    element.addEventListener('mouseenter', handleMouseEnter);
    element.addEventListener('mouseleave', handleMouseLeave);
    element.addEventListener('mousemove', handleMouseMove as unknown as EventListener);

    return () => {
      element.removeEventListener('mouseenter', handleMouseEnter);
      element.removeEventListener('mouseleave', handleMouseLeave);
      element.removeEventListener('mousemove', handleMouseMove as unknown as EventListener);
    };
  }, [handleMouseEnter, handleMouseLeave, handleMouseMove]);

  return { 
    ref, 
    rotateX, 
    rotateY, 
    isHovering 
  } as UseHoloEffectReturn;
}; 
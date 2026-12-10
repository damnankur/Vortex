"use client";
import React from "react";
import type { Channel } from "../../types/server";
import classes from "./ChannelSidebar.module.css";

interface ChannelItemProps {
  channel: Channel;
  isActive: boolean;
  onClick: () => void;
  onMouseEnter?: () => void;
}

export const ChannelItem: React.FC<ChannelItemProps> = ({
  channel,
  isActive,
  onClick,
  onMouseEnter,
}) => {
  return (
    <div className={classes.channelItemWrapper}>
      <button
        type="button"
        className={`${classes.channel} ${isActive ? classes.channelActive : ""}`}
        onClick={onClick}
        onMouseEnter={onMouseEnter}
        aria-label={`Channel: ${channel.name}${channel.isPrivate ? " (Private)" : ""}`}
      >
        <span className={classes.channelHash}>{channel.isPrivate ? "🔒" : "#"}</span>
        <span className={classes.channelName}>{channel.name}</span>
        {channel.isPrivate && !channel.isMember && (
          <span className={classes.channelLockIcon} title="Passkey required">
            🔑
          </span>
        )}
      </button>
    </div>
  );
};
